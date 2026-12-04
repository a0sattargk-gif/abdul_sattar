export type ProjectType =
  | "web-application"
  | "mobile-application"
  | "saas-product"
  | "backend-api"
  | "existing-project"
  | "other";

export interface ContactFormData {
  name: string;
  email: string;
  projectType: ProjectType | "";
  message: string;

  /**
   * Honeypot field.
   * Real users should leave this empty.
   */
  website: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
  document?: string;
  form?: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  errors?: ContactFormErrors;
}

export interface ContactOption<T extends string = string> {
  value: T;
  label: string;
}

export interface ContactDetail {
  id: string;
  label: string;
  value: string;
  description: string;
  href?: string;
}

export interface DocumentSummary {
  name: string;
  size: number;
  mimeType: string;
  extension: string;
}
