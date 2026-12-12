import { SERVICES } from "@/src/data/site";

// Shared by the contact form (client) and the API route (server).
export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Something else"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values) {
  const errors = {};
  const name = (typeof values.name === "string" ? values.name : "").trim();
  const email = (typeof values.email === "string" ? values.email : "").trim();
  const phone = (typeof values.phone === "string" ? values.phone : "").trim();
  const message = (typeof values.message === "string" ? values.message : "").trim();
  const service = (typeof values.service === "string" ? values.service : "").trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";

  if (phone && !/^[0-9+()\-.\s]{6,25}$/.test(phone)) errors.phone = "Please enter a valid phone number.";

  if (service && !SERVICE_OPTIONS.includes(service)) errors.service = "Please choose a listed option.";

  if (message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > 4000) errors.message = "Message is too long (4000 characters max).";

  return { errors, clean: { name, email, phone, service, message } };
}
