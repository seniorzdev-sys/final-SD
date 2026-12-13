import { useEffect, useState } from "react";
import {
  SERVICE_OPTIONS,
  validateContact,
  MAX_MESSAGE_WORDS,
  countWords,
} from "@/src/utils/validate";

import { SITE } from "@/src/data/site";
import Icon from "./Icon";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "",
};

const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500–$10,000",
  "$10,000–$25,000",
  "$25,000+",
  "Not decided",
];

const TIMELINE_OPTIONS = [
  "Within a month",
  "1–3 months",
  "3–6 months",
  "Flexible",
];

export default function ContactForm({ initialService = "" }) {
  const [values, setValues] = useState({
    ...EMPTY,
    service: initialService,
  });

  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  // Live project details word count.
  const messageWordCount = countWords(values.message);

  const isNearWordLimit = messageWordCount >= MAX_MESSAGE_WORDS * 0.9;

  const isOverWordLimit = messageWordCount > MAX_MESSAGE_WORDS;

  useEffect(() => {
    if (initialService) {
      setValues((v) => ({
        ...v,
        service: v.service || initialService,
      }));
    }
  }, [initialService]);

  const set = (e) => {
    const { name, value } = e.target;

    // Prevent project details from exceeding word limit.
    if (name === "message" && countWords(value) > MAX_MESSAGE_WORDS) {
      setErrors((er) => ({
        ...er,
        message: `Maximum ${MAX_MESSAGE_WORDS.toLocaleString()} words allowed.`,
      }));

      return;
    }

    setValues((v) => ({
      ...v,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((er) => ({
        ...er,
        [name]: undefined,
      }));
    }
  };

  // Submit contact inquiry to Next.js API.
  const onSubmit = async (e) => {
    e.preventDefault();

    if (status === "submitting") return;

    setServerError("");

    const { errors: found, clean } = validateContact(values);

    setErrors(found);

    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];

      document.getElementById(`cf-${first}`)?.focus();

      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      const payload = {
        name: clean.name,
        email: clean.email,
        phone: clean.phone || "",
        service: clean.service || "",
        message: clean.message,
        budget: budget,
        timeline: timeline,
        website: values.website,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok === true) {
        setStatus("success");

        setValues({ ...EMPTY });
        setBudget("");
        setTimeline("");
        setErrors({});
        setServerError("");

        return;
      }

      if (data.errors) {
        setErrors(data.errors);
      }

      setServerError(
        data.message || "Your message could not be sent right now.",
      );

      setStatus("error");
    } catch (error) {
      console.error("Contact submission error:", error);

      setServerError(
        "We couldn't reach the server. Please check your connection and try again.",
      );

      setStatus("error");
    }
  };

  // Success screen.
  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <Icon name="Check" size={28} />

        <h3>Message sent</h3>

        <p>
          Thank you. We&apos;ve received your message and will reply to the
          email address you provided.
        </p>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setStatus("idle");
            setServerError("");
          }}
        >
          <span>Send another message</span>
        </button>
      </div>
    );
  }

  // Reusable input field.
  const field = (id, label, props = {}, required = false) => (
    <div className={`field${errors[id] ? " has-error" : ""}`}>
      <label htmlFor={`cf-${id}`}>
        {label}

        {required ? (
          <span aria-hidden="true"> *</span>
        ) : (
          <span className="optional"> (optional)</span>
        )}
      </label>

      <input
        id={`cf-${id}`}
        name={id}
        value={values[id]}
        onChange={set}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `cf-${id}-err` : undefined}
        required={required}
        {...props}
      />

      {errors[id] && (
        <p className="field-error" id={`cf-${id}-err`}>
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
      aria-busy={status === "submitting"}
    >
      {/* Form introduction */}
      <div className="brief-intro">
        <span className="studio-kicker">PROJECT BRIEF</span>

        <h2>Tell us what you have in mind.</h2>

        <p>
          Share a few details so we can make the first conversation productive.
        </p>
      </div>

      {/* Name and email */}
      <div className="field-row">
        {field(
          "name",
          "Full name",
          {
            type: "text",
            autoComplete: "name",
            maxLength: 100,
          },
          true,
        )}

        {field(
          "email",
          "Email",
          {
            type: "email",
            autoComplete: "email",
            inputMode: "email",
            maxLength: 254,
          },
          true,
        )}
      </div>

      {/* Phone and service */}
      <div className="field-row">
        {field("phone", "Phone", {
          type: "tel",
          autoComplete: "tel",
        })}

        <div className={`field${errors.service ? " has-error" : ""}`}>
          <label htmlFor="cf-service">
            Service
            <span className="optional"> (optional)</span>
          </label>

          <select
            id="cf-service"
            name="service"
            value={values.service}
            onChange={set}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "cf-service-err" : undefined}
          >
            <option value="">Select a service</option>

            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {errors.service && (
            <p className="field-error" id="cf-service-err">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      {/* Project details with live word counter */}
      <div className={`field${errors.message ? " has-error" : ""}`}>
        <label htmlFor="cf-message">
          Project details
          <span aria-hidden="true"> *</span>
        </label>

        <textarea
          id="cf-message"
          name="message"
          rows={6}
          placeholder="What are you building, who is it for, and what would success look like?"
          value={values.message}
          onChange={set}
          aria-invalid={!!errors.message || isOverWordLimit}
          aria-describedby={
            errors.message
              ? "cf-message-count cf-message-err"
              : "cf-message-count"
          }
          required
        />

        {/* Live word counter */}
        <div className="project-word-info">
          <span className="project-word-hint">
            Maximum 2,500 words allowed.
          </span>

          <span
            id="cf-message-count"
            className={`project-word-count ${
              messageWordCount >= MAX_MESSAGE_WORDS
                ? "word-limit-reached"
                : isNearWordLimit
                  ? "word-limit-warning"
                  : ""
            }`}
          >
            {messageWordCount.toLocaleString()} /{" "}
            {MAX_MESSAGE_WORDS.toLocaleString()} words
          </span>
        </div>

        {errors.message && (
          <p className="field-error" id="cf-message-err">
            {errors.message}
          </p>
        )}
      </div>

      {/* Budget and timeline */}
      <div className="field-row">
        <div className="field">
          <label htmlFor="brief-budget">Budget (optional)</label>

          <select
            id="brief-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Select budget range</option>

            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="brief-timeline">Timeline (optional)</label>

          <select
            id="brief-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
          >
            <option value="">Select timeline</option>

            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Honeypot spam protection */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>

        <input
          id="cf-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set}
        />
      </div>

      {/* Server error message */}
      {status === "error" && (
        <div className="form-error" role="alert">
          <p>{serverError}</p>

          <p>
            You can also email us directly at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={status === "submitting"}
      >
        <span>{status === "submitting" ? "Sending…" : "Send message"}</span>

        <Icon name="ArrowRight" size={18} className="btn-arrow" />
      </button>
    </form>
  );
}
