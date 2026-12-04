import type {
  ContactFormData,
  ContactFormErrors,
  ProjectType,
} from "@/types/contact";

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const PROJECT_TYPES: ProjectType[] = [
  "web-application",
  "mobile-application",
  "saas-product",
  "backend-api",
  "existing-project",
  "other",
];

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  } else if (name.length > 80) {
    errors.name = "Name must not exceed 80 characters.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 160) {
    errors.email = "Email address is too long.";
  } else if (!EMAIL_PATTERN.test(email) || email.includes("..")) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.projectType || !PROJECT_TYPES.includes(data.projectType)) {
    errors.projectType = "Please select a project type.";
  }

  if (!message) {
    errors.message = "Please describe your project.";
  } else if (message.length < 20) {
    errors.message =
      "Please provide at least 20 characters about your project.";
  } else if (message.length > 3000) {
    errors.message = "Project description must not exceed 3,000 characters.";
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function sanitizeContactFormData(
  data: ContactFormData,
): ContactFormData {
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    projectType: data.projectType,
    message: data.message.trim(),
    website: data.website.trim(),
  };
}
