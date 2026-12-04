import { NextResponse } from "next/server";

import {
  createContactEmailHtml,
  createContactEmailSubject,
  createContactEmailText,
} from "@/lib/email/contactEmailTemplate";

import {
  createEmailTransporter,
  getContactRecipient,
} from "@/lib/email/transporter";

import { verifyEmailAddressServer } from "@/lib/email/verifyEmailAddress";

import type {
  ContactApiResponse,
  ContactFormData,
  DocumentSummary,
  ProjectType,
} from "@/types/contact";

import {
  hasValidationErrors,
  sanitizeContactFormData,
  validateContactForm,
} from "@/utils/contactValidation";

import {
  MAX_DOCUMENT_SIZE_BYTES,
  validateDocumentBytes,
} from "@/utils/documentValidation";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = MAX_DOCUMENT_SIZE_BYTES + 2 * 1024 * 1024; // 7 MB ceiling

interface ParsedSubmission {
  rawData: ContactFormData;
  documentFile: File | null;
}

function readStringField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

async function parseContactRequest(request: Request): Promise<ParsedSubmission> {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const uploadedEntry = formData.get("document");
    const documentFile =
      uploadedEntry instanceof File &&
      (uploadedEntry.size > 0 || uploadedEntry.name.trim().length > 0)
        ? uploadedEntry
        : null;

    return {
      rawData: {
        name: readStringField(formData, "name"),
        email: readStringField(formData, "email"),
        projectType: readStringField(formData, "projectType") as
          | ProjectType
          | "",
        message: readStringField(formData, "message"),
        website: readStringField(formData, "website"),
      },
      documentFile,
    };
  }

  const body = (await request.json()) as Partial<ContactFormData>;

  return {
    rawData: {
      name: typeof body.name === "string" ? body.name : "",
      email: typeof body.email === "string" ? body.email : "",
      projectType: (body.projectType ?? "") as ProjectType | "",
      message: typeof body.message === "string" ? body.message : "",
      website: typeof body.website === "string" ? body.website : "",
    },
    documentFile: null,
  };
}

export async function POST(request: Request) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
        return NextResponse.json<ContactApiResponse>(
          {
            success: false,
            message:
              "Your submission is too large. Please keep attachments under 5 MB.",
            errors: {
              document: "Attachment exceeds the 5 MB upload limit.",
            },
          },
          { status: 413 },
        );
      }
    }

    const { rawData, documentFile } = await parseContactRequest(request);

    /*
     * Honeypot spam protection.
     * Automated bots often complete hidden fields.
     * Return a generic success response so bots do not learn
     * that the submission was rejected.
     */
    if (rawData.website.trim()) {
      return NextResponse.json<ContactApiResponse>({
        success: true,
        message: "Your message has been sent successfully.",
      });
    }

    const data = sanitizeContactFormData(rawData);
    const errors = validateContactForm(data);

    // Server-side email verification (disposable, typo, reserved, live MX record)
    if (!errors.email) {
      const emailCheck = await verifyEmailAddressServer(data.email);
      if (!emailCheck.valid && emailCheck.error) {
        errors.email = emailCheck.error;
      }
    }

    let attachmentBuffer: Buffer | null = null;
    let documentSummary: DocumentSummary | undefined;

    if (documentFile) {
      const arrayBuffer = await documentFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      const docValidation = validateDocumentBytes({
        fileName: documentFile.name,
        fileSize: documentFile.size,
        mimeType: documentFile.type,
        bytes,
      });

      if (!docValidation.valid) {
        errors.document =
          docValidation.error ?? "The attached document is invalid.";
      } else if (
        docValidation.sanitizedName &&
        docValidation.canonicalMimeType &&
        docValidation.extension
      ) {
        attachmentBuffer = Buffer.from(bytes);
        documentSummary = {
          name: docValidation.sanitizedName,
          size: bytes.length,
          mimeType: docValidation.canonicalMimeType,
          extension: docValidation.extension,
        };
      }
    }

    if (hasValidationErrors(errors)) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message: "Please review the highlighted fields.",
          errors,
        },
        {
          status: 400,
        },
      );
    }

    const transporter = createEmailTransporter();
    const recipient = getContactRecipient();

    await transporter.sendMail({
      from: {
        name: "Portfolio Contact Form",
        address: recipient,
      },

      to: recipient,

      /*
       * Replies go to the visitor, while the sender remains
       * your authenticated account.
       */
      replyTo: {
        name: data.name,
        address: data.email,
      },

      subject: createContactEmailSubject(data),

      text: createContactEmailText(data, documentSummary),

      html: createContactEmailHtml(data, documentSummary),

      attachments:
        attachmentBuffer && documentSummary
          ? [
              {
                filename: documentSummary.name,
                content: attachmentBuffer,
                contentType: documentSummary.mimeType,
              },
            ]
          : undefined,
    });

    return NextResponse.json<ContactApiResponse>({
      success: true,
      message: "Thank you. Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);

    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Your message could not be sent. Please try again later.",
      },
      {
        status: 500,
      },
    );
  }
}
