import { SERVICES } from "@/src/data/site";

// Shared by the contact form and API route.
export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Something else",
];

// Maximum project description word limit.
export const MAX_MESSAGE_WORDS = 2500;

// Reusable word counter.
export function countWords(text) {
  if (typeof text !== "string") return 0;

  const trimmed = text.trim();

  return trimmed ? trimmed.split(/\s+/).length : 0;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values) {
  const errors = {};

  const name = (typeof values.name === "string" ? values.name : "").trim();

  const email = (typeof values.email === "string" ? values.email : "").trim();

  const phone = (typeof values.phone === "string" ? values.phone : "").trim();

  const message = (
    typeof values.message === "string" ? values.message : ""
  ).trim();

  const service = (
    typeof values.service === "string" ? values.service : ""
  ).trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(email) || email.length > 254)
    errors.email = "Please enter a valid email address.";

  if (phone && !/^[0-9+()\-.\s]{6,25}$/.test(phone))
    errors.phone = "Please enter a valid phone number.";

  if (service && !SERVICE_OPTIONS.includes(service))
    errors.service = "Please choose a listed option.";

  // Project details validation.
  if (message.length < 10) {
    errors.message = "Please tell us a little more (at least 10 characters).";
  } else if (countWords(message) > MAX_MESSAGE_WORDS) {
    errors.message = `Project details cannot exceed ${MAX_MESSAGE_WORDS.toLocaleString()} words.`;
  }

  return {
    errors,
    clean: {
      name,
      email,
      phone,
      service,
      message,
    },
  };
}
