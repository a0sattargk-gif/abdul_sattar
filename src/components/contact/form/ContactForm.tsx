"use client";

import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from "lucide-react";

import { CONTACT_PROJECT_TYPES } from "@/constants/contact";

import type {
  ContactApiResponse,
  ContactFormData,
  ContactFormErrors,
} from "@/types/contact";

import {
  hasValidationErrors,
  validateContactForm,
} from "@/utils/contactValidation";

import {
  ALLOWED_DOCUMENT_LABEL,
  DOCUMENT_ACCEPT_ATTRIBUTE,
  formatFileSize,
  MAX_DOCUMENT_SIZE_LABEL,
  validateBrowserDocumentFile,
} from "@/utils/documentValidation";

const INITIAL_FORM_DATA: ContactFormData = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  website: "",
};

type SubmissionState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [verifiedFileLabel, setVerifiedFileLabel] = useState<string>("");
  const [isCheckingFile, setIsCheckingFile] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  function resetStatusBanner() {
    if (submissionState !== "idle") {
      setSubmissionState("idle");
      setStatusMessage("");
    }
  }

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
      form: undefined,
    }));

    resetStatusBanner();
  }

  async function processSelectedFile(file: File | undefined) {
    if (!file) {
      return;
    }

    setIsCheckingFile(true);
    setErrors((currentErrors) => ({
      ...currentErrors,
      document: undefined,
      form: undefined,
    }));
    resetStatusBanner();

    const validation = await validateBrowserDocumentFile(file);
    setIsCheckingFile(false);

    if (!validation.valid) {
      setDocumentFile(null);
      setVerifiedFileLabel("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setErrors((currentErrors) => ({
        ...currentErrors,
        document: validation.error ?? "Invalid document file.",
      }));
      return;
    }

    setDocumentFile(file);
    setVerifiedFileLabel(
      `${validation.sanitizedName ?? file.name} (${formatFileSize(file.size)})`,
    );
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    void processSelectedFile(file);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDraggingFile(false);
    const file = event.dataTransfer.files?.[0];
    void processSelectedFile(file);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!isDraggingFile) {
      setIsDraggingFile(true);
    }
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDraggingFile(false);
  }

  function handleRemoveDocument() {
    setDocumentFile(null);
    setVerifiedFileLabel("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors((currentErrors) => ({
      ...currentErrors,
      document: undefined,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isCheckingFile) {
      return;
    }

    const validationErrors = validateContactForm(formData);

    if (documentFile) {
      const docResult = await validateBrowserDocumentFile(documentFile);
      if (!docResult.valid) {
        validationErrors.document =
          docResult.error ?? "The selected document is invalid.";
      }
    }

    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setSubmissionState("error");
      setStatusMessage("Please review the highlighted fields.");
      focusFirstInvalidField(validationErrors);
      return;
    }

    setSubmissionState("submitting");
    setStatusMessage("Verifying details and sending your enquiry...");

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("projectType", formData.projectType);
      payload.append("message", formData.message);
      payload.append("website", formData.website);

      if (documentFile) {
        payload.append("document", documentFile);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });

      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        setErrors(result.errors ?? {});
        setSubmissionState("error");
        setStatusMessage(result.message || "Your message could not be sent.");

        if (result.errors) {
          focusFirstInvalidField(result.errors);
        }

        return;
      }

      setFormData(INITIAL_FORM_DATA);
      setDocumentFile(null);
      setVerifiedFileLabel("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setErrors({});
      setSubmissionState("success");
      setStatusMessage(result.message);
    } catch (error) {
      console.error("Contact request failed:", error);

      setSubmissionState("error");
      setStatusMessage("A connection error occurred. Please try again.");
    }
  }

  const isSubmitting = submissionState === "submitting";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-3xl border border-navy-200/90 bg-white p-6 shadow-[0_28px_70px_-18px_rgba(2,6,23,0.12)] sm:p-9 lg:p-11"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy-950 via-emerald-brand-600 to-teal-500"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" error={errors.name} required>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            maxLength={80}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={getInputClasses(Boolean(errors.name))}
            placeholder="Your full name"
          />
        </FormField>

        <FormField
          id="contact-email"
          label="Email Address"
          error={errors.email}
          required
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            maxLength={160}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={getInputClasses(Boolean(errors.email))}
            placeholder="you@company.com"
          />
        </FormField>

        <div className="sm:col-span-2">
          <FormField
            id="contact-project-type"
            label="Project Type"
            error={errors.projectType}
            required
          >
            <select
              id="contact-project-type"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={
                errors.projectType ? "contact-project-type-error" : undefined
              }
              className={getInputClasses(Boolean(errors.projectType))}
            >
              <option value="" className="bg-white text-navy-500">
                Select project type
              </option>
              {CONTACT_PROJECT_TYPES.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-white text-navy-950"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField
            id="contact-message"
            label="Project Description"
            error={errors.message}
            required
          >
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              minLength={20}
              maxLength={3000}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={[
                "contact-message-help",
                errors.message ? "contact-message-error" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              className={`${getInputClasses(Boolean(errors.message))} resize-y`}
              placeholder="Tell us about your project, goals, and what you need built."
            />

            <div className="mt-2 flex items-center justify-between gap-4">
              <p
                id="contact-message-help"
                className="text-sm font-medium text-navy-600"
              >
                Minimum 20 characters
              </p>

              <p className="text-sm font-medium text-navy-600">
                {formData.message.length}/3000
              </p>
            </div>
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField
            id="contact-document"
            label="Share a Document"
            error={errors.document}
            optional
          >
            <input
              ref={fileInputRef}
              id="contact-document"
              name="document"
              type="file"
              accept={DOCUMENT_ACCEPT_ATTRIBUTE}
              onChange={handleFileInputChange}
              className="sr-only"
              aria-describedby="contact-document-help"
            />

            {!documentFile ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Upload project document"
                className={[
                  "group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition",
                  errors.document
                    ? "border-rose-400 bg-rose-50/70"
                    : isDraggingFile
                      ? "border-emerald-brand-600 bg-emerald-brand-50/70"
                      : "border-navy-300 bg-slate-50/80 hover:border-emerald-brand-500 hover:bg-emerald-brand-50/30",
                ].join(" ")}
              >
                <div className="flex size-12 items-center justify-center rounded-2xl border border-navy-200 bg-white text-emerald-brand-600 shadow-sm transition group-hover:scale-105">
                  {isCheckingFile ? (
                    <Loader2 className="size-6 animate-spin" aria-hidden="true" />
                  ) : (
                    <UploadCloud className="size-6" aria-hidden="true" />
                  )}
                </div>

                <p className="mt-3.5 text-base font-bold text-navy-950">
                  {isCheckingFile
                    ? "Verifying file integrity..."
                    : "Click to upload or drag & drop a document"}
                </p>

                <p
                  id="contact-document-help"
                  className="mt-1.5 text-sm font-medium text-navy-600"
                >
                  {ALLOWED_DOCUMENT_LABEL} · Max {MAX_DOCUMENT_SIZE_LABEL} ·
                  Verified for file signature &amp; integrity
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 rounded-2xl border border-emerald-brand-300 bg-emerald-brand-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-brand-600 text-white">
                    <FileText className="size-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-base font-bold text-navy-950">
                      {verifiedFileLabel}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand-700">
                      <ShieldCheck className="size-4" aria-hidden="true" />
                      <span>File signature &amp; integrity verified</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 bg-white px-3.5 py-2 text-sm font-semibold text-navy-800 transition hover:border-navy-300 hover:bg-navy-50"
                  >
                    <Paperclip className="size-4" aria-hidden="true" />
                    Replace
                  </button>

                  <button
                    type="button"
                    onClick={handleRemoveDocument}
                    aria-label="Remove attached document"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-sm font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-50"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </FormField>
        </div>
      </div>

      {/* Honeypot field */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {errors.form && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm font-semibold text-rose-700"
        >
          {errors.form}
        </p>
      )}

      {statusMessage && (
        <div
          role={submissionState === "error" ? "alert" : "status"}
          aria-live="polite"
          className={[
            "mt-6 flex items-center gap-3 rounded-xl border p-4 text-base font-semibold",
            submissionState === "success"
              ? "border-emerald-brand-600 bg-navy-950 text-white"
              : submissionState === "error"
                ? "border-rose-300 bg-rose-50 text-rose-800"
                : "border-navy-300 bg-navy-50 text-navy-900",
          ].join(" ")}
        >
          {submissionState === "success" ? (
            <CheckCircle2
              className="size-5 shrink-0 text-emerald-brand-400"
              aria-hidden="true"
            />
          ) : submissionState === "error" ? (
            <AlertCircle
              className="size-5 shrink-0 text-rose-600"
              aria-hidden="true"
            />
          ) : (
            <Loader2
              className="size-5 shrink-0 animate-spin text-emerald-brand-600"
              aria-hidden="true"
            />
          )}
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Long full-width submit button with reassurance text underneath */}
      <div className="mt-8 border-t border-navy-200 pt-7">
        <button
          type="submit"
          disabled={isSubmitting || isCheckingFile}
          className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-brand-600 via-emerald-brand-600 to-emerald-brand-700 px-8 py-4 text-base font-bold tracking-wide text-white shadow-[0_16px_32px_-8px_rgba(5,150,105,0.45)] transition duration-300 hover:-translate-y-0.5 hover:from-emerald-brand-500 hover:to-emerald-brand-700 hover:shadow-[0_20px_38px_-8px_rgba(5,150,105,0.55)] disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              <span>Sending Your Message...</span>
            </>
          ) : (
            <>
              <span>Send Project Inquiry</span>
              <ArrowRight
                className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="mt-4 text-center text-sm leading-6 text-navy-600">
          Your information and attached documents are strictly confidential and
          used only to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  children: React.ReactNode;
  error?: string;
  required?: boolean;
  optional?: boolean;
}

function FormField({
  id,
  label,
  children,
  error,
  required = false,
  optional = false,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-center justify-between gap-3 text-base font-bold text-navy-950"
      >
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-emerald-brand-600">
              *
            </span>
          )}
        </span>

        {optional && (
          <span className="text-xs font-semibold uppercase tracking-wider text-navy-500">
            Optional
          </span>
        )}
      </label>

      <div className="mt-2.5">{children}</div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-sm font-semibold text-rose-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function getInputClasses(hasError: boolean): string {
  return [
    "min-h-13 w-full rounded-xl border bg-slate-50/80 px-4 py-3.5 text-base leading-6 text-navy-950 outline-none transition placeholder:text-navy-400",
    "hover:border-navy-300 hover:bg-white",
    "focus:border-emerald-brand-600 focus:bg-white focus:ring-4 focus:ring-emerald-brand-500/15",
    hasError ? "border-rose-500 bg-rose-50" : "border-navy-200",
  ].join(" ");
}

function focusFirstInvalidField(errors: ContactFormErrors) {
  const fieldOrder: Array<keyof ContactFormErrors> = [
    "name",
    "email",
    "projectType",
    "message",
    "document",
  ];

  const firstInvalidField = fieldOrder.find((field) => errors[field]);
  if (!firstInvalidField) {
    return;
  }

  const element = document.getElementById(
    `contact-${toKebabCase(firstInvalidField)}`,
  );
  element?.focus();
}

function toKebabCase(value: string): string {
  return value.replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`);
}
