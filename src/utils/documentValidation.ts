export const MAX_DOCUMENT_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_DOCUMENT_SIZE_LABEL = "5 MB";

export type AllowedDocumentExtension =
  | "pdf"
  | "docx"
  | "txt"
  | "png"
  | "jpg"
  | "jpeg"
  | "webp";

interface DocumentRule {
  extensions: AllowedDocumentExtension[];
  mimeTypes: string[];
  canonicalMimeType: string;
  label: string;
}

export const ALLOWED_DOCUMENT_RULES: DocumentRule[] = [
  {
    extensions: ["pdf"],
    mimeTypes: ["application/pdf", "application/x-pdf"],
    canonicalMimeType: "application/pdf",
    label: "PDF",
  },
  {
    extensions: ["docx"],
    mimeTypes: [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/zip",
      "application/x-zip-compressed",
    ],
    canonicalMimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    label: "DOCX",
  },
  {
    extensions: ["txt"],
    mimeTypes: ["text/plain"],
    canonicalMimeType: "text/plain",
    label: "TXT",
  },
  {
    extensions: ["png"],
    mimeTypes: ["image/png"],
    canonicalMimeType: "image/png",
    label: "PNG",
  },
  {
    extensions: ["jpg", "jpeg"],
    mimeTypes: ["image/jpeg", "image/jpg", "image/pjpeg"],
    canonicalMimeType: "image/jpeg",
    label: "JPG/JPEG",
  },
  {
    extensions: ["webp"],
    mimeTypes: ["image/webp"],
    canonicalMimeType: "image/webp",
    label: "WEBP",
  },
];

export const DOCUMENT_ACCEPT_ATTRIBUTE =
  ".pdf,.docx,.txt,.png,.jpg,.jpeg,.webp,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,image/png,image/jpeg,image/webp";

export const ALLOWED_DOCUMENT_LABEL = "PDF, DOCX, TXT, PNG, JPG, or WEBP";

const BLOCKED_DANGEROUS_EXTENSIONS = new Set([
  "exe",
  "bat",
  "cmd",
  "sh",
  "bash",
  "ps1",
  "msi",
  "dll",
  "scr",
  "com",
  "pif",
  "vbs",
  "js",
  "mjs",
  "cjs",
  "ts",
  "jar",
  "apk",
  "dmg",
  "pkg",
  "deb",
  "rpm",
  "php",
  "py",
  "rb",
  "pl",
  "html",
  "htm",
  "svg",
  "xml",
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
]);

export interface DocumentValidationResult {
  valid: boolean;
  error?: string;
  sanitizedName?: string;
  extension?: AllowedDocumentExtension;
  canonicalMimeType?: string;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function sanitizeDocumentFilename(rawName: string): string {
  const baseName = rawName.split(/[/\\]/).pop() ?? "document";
  const cleaned = baseName
    .replace(/[\x00-\x1f\x7f]/g, "")
    .replace(/[^a-zA-Z0-9._ -]/g, "_")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) {
    return "document";
  }

  return cleaned.slice(0, 120);
}

function getExtension(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  if (lastDot <= 0 || lastDot === filename.length - 1) {
    return "";
  }
  return filename.slice(lastDot + 1).toLowerCase();
}

function hasDangerousDoubleExtension(filename: string): boolean {
  const parts = filename.toLowerCase().split(".").filter(Boolean);
  if (parts.length < 2) {
    return false;
  }
  // Inspect all extension segments except the base name
  return parts.slice(1).some((part) => BLOCKED_DANGEROUS_EXTENSIONS.has(part));
}

function findRuleByExtension(ext: string): DocumentRule | undefined {
  return ALLOWED_DOCUMENT_RULES.find((rule) =>
    rule.extensions.includes(ext as AllowedDocumentExtension),
  );
}

function startsWithBytes(
  bytes: Uint8Array,
  signature: number[],
  offset = 0,
): boolean {
  if (bytes.length < offset + signature.length) {
    return false;
  }
  for (let i = 0; i < signature.length; i++) {
    if (bytes[offset + i] !== signature[i]) {
      return false;
    }
  }
  return true;
}

function containsSequence(
  bytes: Uint8Array,
  sequence: number[],
  start = 0,
  end = bytes.length,
): boolean {
  const limit = Math.min(end, bytes.length) - sequence.length;
  outer: for (let i = Math.max(0, start); i <= limit; i++) {
    for (let j = 0; j < sequence.length; j++) {
      if (bytes[i + j] !== sequence[j]) {
        continue outer;
      }
    }
    return true;
  }
  return false;
}

function decodeAsciiSlice(
  bytes: Uint8Array,
  start: number,
  end: number,
): string {
  const slice = bytes.subarray(Math.max(0, start), Math.min(bytes.length, end));
  let result = "";
  for (let i = 0; i < slice.length; i++) {
    result += String.fromCharCode(slice[i]);
  }
  return result;
}

function validatePdfBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 64) {
    return "The PDF file appears empty or corrupted.";
  }

  // Allow optional UTF-8 BOM or leading whitespace before %PDF-
  let headerOffset = 0;
  if (startsWithBytes(bytes, [0xef, 0xbb, 0xbf])) {
    headerOffset = 3;
  }
  while (
    headerOffset < Math.min(16, bytes.length) &&
    (bytes[headerOffset] === 0x20 ||
      bytes[headerOffset] === 0x0a ||
      bytes[headerOffset] === 0x0d ||
      bytes[headerOffset] === 0x09)
  ) {
    headerOffset++;
  }

  // "%PDF-"
  if (!startsWithBytes(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d], headerOffset)) {
    return "This file does not match a valid PDF signature. Please upload a real PDF file rather than a renamed file.";
  }

  const versionHeader = decodeAsciiSlice(
    bytes,
    headerOffset + 5,
    headerOffset + 9,
  );
  if (!/^[12]\.\d/.test(versionHeader)) {
    return "The PDF header is invalid or corrupted.";
  }

  const tailText = decodeAsciiSlice(
    bytes,
    Math.max(0, bytes.length - 2048),
    bytes.length,
  );
  if (!tailText.includes("%%EOF")) {
    return "The PDF file appears truncated or corrupted (missing EOF marker).";
  }

  // Verify core PDF object markers exist so spoofed text files starting with "%PDF-1.4\n%%EOF" fail
  const hasStartXref = tailText.includes("startxref");
  const sampleText = decodeAsciiSlice(
    bytes,
    headerOffset,
    Math.min(bytes.length, 65536),
  );
  const hasObjects =
    sampleText.includes(" obj") ||
    sampleText.includes("\nobj") ||
    sampleText.includes("\robj");

  if (!hasStartXref || !hasObjects) {
    return "The PDF structure appears invalid or corrupted.";
  }

  return null;
}

function validateDocxBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 128) {
    return "The DOCX file appears empty or corrupted.";
  }

  // Must start with ZIP local file header "PK\x03\x04"
  if (!startsWithBytes(bytes, [0x50, 0x4b, 0x03, 0x04])) {
    return "This file does not match a valid DOCX signature. Please upload an authentic .docx Word document.";
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  // Locate ZIP End of Central Directory (EOCD: 0x06054b50)
  const minSearchStart = Math.max(0, bytes.length - 65557);
  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= minSearchStart; i--) {
    if (
      bytes[i] === 0x50 &&
      bytes[i + 1] === 0x4b &&
      bytes[i + 2] === 0x05 &&
      bytes[i + 3] === 0x06
    ) {
      const commentLen = view.getUint16(i + 20, true);
      if (i + 22 + commentLen === bytes.length) {
        eocdOffset = i;
        break;
      }
    }
  }

  if (eocdOffset === -1) {
    return "The DOCX archive appears truncated or corrupted.";
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const cdSize = view.getUint32(eocdOffset + 12, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);

  if (
    totalEntries < 2 ||
    cdSize === 0 ||
    cdOffset + cdSize > eocdOffset
  ) {
    return "The DOCX archive index is invalid or corrupted.";
  }

  // Walk ZIP central directory entries to verify structural integrity and DOCX manifest files
  let cursor = cdOffset;
  const cdEnd = cdOffset + cdSize;
  let parsedEntries = 0;
  let hasContentTypes = false;
  let hasWordDocument = false;
  const utf8Decoder = new TextDecoder("utf-8", { fatal: false });

  while (cursor < cdEnd) {
    if (cursor + 46 > cdEnd) {
      return "The DOCX directory structure is corrupted.";
    }

    const signature = view.getUint32(cursor, true);
    if (signature !== 0x02014b50) {
      return "The DOCX directory entry is corrupted.";
    }

    const fileNameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);

    const nextCursor = cursor + 46 + fileNameLength + extraLength + commentLength;
    if (nextCursor > cdEnd || localHeaderOffset + 30 > cdOffset) {
      return "The DOCX archive offsets are corrupted.";
    }

    // Verify local file header signature at offset
    if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
      return "The DOCX internal file header is corrupted.";
    }

    const entryName = utf8Decoder.decode(
      bytes.subarray(cursor + 46, cursor + 46 + fileNameLength),
    );
    const normalizedName = entryName.toLowerCase();

    if (normalizedName === "[content_types].xml") {
      hasContentTypes = true;
    } else if (normalizedName === "word/document.xml") {
      hasWordDocument = true;
    }

    parsedEntries++;
    cursor = nextCursor;
  }

  if (parsedEntries !== totalEntries) {
    return "The DOCX file count does not match its directory (file may be corrupted).";
  }

  if (!hasContentTypes || !hasWordDocument) {
    return "This file is a ZIP archive but not a valid Word (.docx) document.";
  }

  return null;
}

function validatePngBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 45) {
    return "The PNG image appears empty or corrupted.";
  }

  // PNG magic header: 89 50 4E 47 0D 0A 1A 0A
  if (
    !startsWithBytes(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  ) {
    return "This file does not match a valid PNG image signature.";
  }

  // IHDR chunk at offset 12
  if (!startsWithBytes(bytes, [0x49, 0x48, 0x44, 0x52], 12)) {
    return "The PNG image header (IHDR) is corrupted.";
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16, false);
  const height = view.getUint32(20, false);

  if (width === 0 || height === 0 || width > 20000 || height > 20000) {
    return "The PNG image dimensions are invalid or corrupted.";
  }

  // IEND chunk with CRC: 49 45 4E 44 AE 42 60 82 near the end
  const hasIend = containsSequence(
    bytes,
    [0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82],
    Math.max(0, bytes.length - 32),
    bytes.length,
  );
  if (!hasIend) {
    return "The PNG image appears truncated or corrupted (missing IEND marker).";
  }

  return null;
}

function validateJpegBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 128) {
    return "The JPEG image appears empty or corrupted.";
  }

  // SOI marker: FF D8 FF
  if (!startsWithBytes(bytes, [0xff, 0xd8, 0xff])) {
    return "This file does not match a valid JPEG image signature.";
  }

  // EOI marker: FF D9 near end
  const hasEoi = containsSequence(
    bytes,
    [0xff, 0xd9],
    Math.max(0, bytes.length - 64),
    bytes.length,
  );
  if (!hasEoi) {
    return "The JPEG image appears truncated or corrupted (missing EOI marker).";
  }

  return null;
}

function validateWebpBytes(bytes: Uint8Array): string | null {
  if (bytes.length < 24) {
    return "The WEBP image appears empty or corrupted.";
  }

  // RIFF....WEBP
  if (
    !startsWithBytes(bytes, [0x52, 0x49, 0x46, 0x46], 0) ||
    !startsWithBytes(bytes, [0x57, 0x45, 0x42, 0x50], 8)
  ) {
    return "This file does not match a valid WEBP image signature.";
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const riffSize = view.getUint32(4, true);

  if (riffSize < 12 || riffSize + 8 > bytes.length) {
    return "The WEBP image appears truncated or corrupted.";
  }

  return null;
}

function validateTxtBytes(bytes: Uint8Array): string | null {
  if (bytes.length === 0) {
    return "The text document is empty.";
  }

  // Reject binary signatures disguised as .txt
  const binarySignatures: number[][] = [
    [0x4d, 0x5a], // MZ (EXE/DLL)
    [0x7f, 0x45, 0x4c, 0x46], // ELF
    [0x25, 0x50, 0x44, 0x46, 0x2d], // %PDF-
    [0x50, 0x4b, 0x03, 0x04], // ZIP/DOCX/JAR
    [0x89, 0x50, 0x4e, 0x47], // PNG
    [0xff, 0xd8, 0xff], // JPEG
    [0x47, 0x49, 0x46, 0x38], // GIF8
    [0x52, 0x61, 0x72, 0x21], // Rar!
    [0x1f, 0x8b], // GZIP
  ];

  for (const sig of binarySignatures) {
    if (startsWithBytes(bytes, sig)) {
      return "This file contains binary data rather than plain text (.txt).";
    }
  }

  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] === 0x00) {
      return "This text file contains invalid binary bytes and cannot be accepted.";
    }
  }

  try {
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (!decoded.trim()) {
      return "The text document contains no readable content.";
    }
  } catch {
    return "The text file is corrupted or not valid UTF-8 text.";
  }

  return null;
}

function validateBytesByExtension(
  ext: AllowedDocumentExtension,
  bytes: Uint8Array,
): string | null {
  switch (ext) {
    case "pdf":
      return validatePdfBytes(bytes);
    case "docx":
      return validateDocxBytes(bytes);
    case "png":
      return validatePngBytes(bytes);
    case "jpg":
    case "jpeg":
      return validateJpegBytes(bytes);
    case "webp":
      return validateWebpBytes(bytes);
    case "txt":
      return validateTxtBytes(bytes);
  }
}

export function validateDocumentBytes(params: {
  fileName: string;
  fileSize: number;
  mimeType?: string;
  bytes: Uint8Array;
}): DocumentValidationResult {
  const { fileName, fileSize, mimeType = "", bytes } = params;

  const sanitizedName = sanitizeDocumentFilename(fileName);

  if (hasDangerousDoubleExtension(sanitizedName)) {
    return {
      valid: false,
      error:
        "Executable, script, or archive extensions are not permitted for security reasons.",
    };
  }

  const ext = getExtension(sanitizedName);
  const rule = findRuleByExtension(ext);

  if (!rule) {
    return {
      valid: false,
      error: `Unsupported file format. Please upload a ${ALLOWED_DOCUMENT_LABEL} file.`,
    };
  }

  if (fileSize <= 0 || bytes.length === 0) {
    return {
      valid: false,
      error: "The selected document is empty or corrupted (0 bytes).",
    };
  }

  if (fileSize > MAX_DOCUMENT_SIZE_BYTES || bytes.length > MAX_DOCUMENT_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size (${formatFileSize(fileSize)}) exceeds the ${MAX_DOCUMENT_SIZE_LABEL} limit. Please compress or share a link in Reference URL.`,
    };
  }

  if (fileSize !== bytes.length) {
    return {
      valid: false,
      error: "The uploaded file appears incomplete or corrupted.",
    };
  }

  const normalizedMime = mimeType.trim().toLowerCase();
  if (
    normalizedMime &&
    normalizedMime !== "application/octet-stream" &&
    !rule.mimeTypes.includes(normalizedMime)
  ) {
    return {
      valid: false,
      error: `The file type (${normalizedMime}) does not match the .${ext} extension.`,
    };
  }

  const signatureError = validateBytesByExtension(
    ext as AllowedDocumentExtension,
    bytes,
  );

  if (signatureError) {
    return {
      valid: false,
      error: signatureError,
    };
  }

  return {
    valid: true,
    sanitizedName,
    extension: ext as AllowedDocumentExtension,
    canonicalMimeType: rule.canonicalMimeType,
  };
}

export async function validateBrowserDocumentFile(
  file: File,
): Promise<DocumentValidationResult> {
  // Quick pre-checks before reading full bytes into memory
  const sanitizedName = sanitizeDocumentFilename(file.name);

  if (hasDangerousDoubleExtension(sanitizedName)) {
    return {
      valid: false,
      error:
        "Executable, script, or archive extensions are not permitted for security reasons.",
    };
  }

  const ext = getExtension(sanitizedName);
  if (!findRuleByExtension(ext)) {
    return {
      valid: false,
      error: `Unsupported file format. Please upload a ${ALLOWED_DOCUMENT_LABEL} file.`,
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: "The selected document is empty or corrupted (0 bytes).",
    };
  }

  if (file.size > MAX_DOCUMENT_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size (${formatFileSize(file.size)}) exceeds the ${MAX_DOCUMENT_SIZE_LABEL} limit.`,
    };
  }

  try {
    const buffer = await file.arrayBuffer();
    return validateDocumentBytes({
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
      bytes: new Uint8Array(buffer),
    });
  } catch {
    return {
      valid: false,
      error: "Could not read the selected file. It may be corrupted or locked.",
    };
  }
}
