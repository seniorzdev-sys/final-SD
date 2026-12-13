import { getSupabase } from "../../src/lib/supabase";
import { validateContact } from "../../src/utils/validate";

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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);

    return res.status(405).json({
      ok: false,
      message: "Method not allowed.",
    });
  }

  try {
    const body = req.body || {};

    // Reject unexpected input types.
    const fields = [
      "name",
      "email",
      "phone",
      "service",
      "message",
      "website",
      "budget",
      "timeline",
    ];

    const values = {};

    for (const field of fields) {
      const value = body[field];

      if (value != null && typeof value !== "string") {
        return res.status(400).json({
          ok: false,
          message: "Invalid form data.",
        });
      }

      values[field] = (value || "").trim();
    }

    // Honeypot spam protection.
    if (values.website) {
      return res.status(200).json({ ok: true });
    }

    // Server-side validation.
    const { errors, clean } = validateContact(values);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        ok: false,
        errors,
        message: "Please check the form fields.",
      });
    }

    if (values.budget && !BUDGET_OPTIONS.includes(values.budget)) {
      return res.status(400).json({
        ok: false,
        message: "Invalid budget selection.",
      });
    }

    if (values.timeline && !TIMELINE_OPTIONS.includes(values.timeline)) {
      return res.status(400).json({
        ok: false,
        message: "Invalid timeline selection.",
      });
    }

    if (
      clean.name.length > 100 ||
      clean.email.length > 254 ||
      clean.message.length > 3700
    ) {
      return res.status(400).json({
        ok: false,
        message: "One or more fields are too long.",
      });
    }

    // Connect to Supabase.
    const supabase = getSupabase();

    // Save client inquiry.
    const { error } = await supabase.from("contact_inquiries").insert({
      full_name: clean.name,
      email: clean.email,
      phone: clean.phone || null,
      service: clean.service || null,
      project_details: clean.message,
      budget: values.budget || null,
      timeline: values.timeline || null,
    });

    if (error) {
      console.error("Supabase insert error:", error.message);

      return res.status(500).json({
        ok: false,
        message: "Your message could not be saved. Please try again.",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Message submitted successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error.message);

    return res.status(500).json({
      ok: false,
      message: "Something went wrong. Please try again.",
    });
  }
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "32kb",
    },
  },
};
