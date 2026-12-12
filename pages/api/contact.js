import { validateContact } from "@/src/utils/validate";

// Very small in-memory rate limit (per server instance). Use a shared store in multi-instance deployments.
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Method not allowed." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot: pretend nothing happened, but send nothing.
  if (body.website) return res.status(200).json({ ok: true });

  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").toString().split(",")[0].trim();
  if (limited(ip)) return res.status(429).json({ ok: false, message: "Too many messages. Please try again later." });

  const { errors, clean } = validateContact(body);
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors, message: "Please correct the highlighted fields." });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    // Never claim success when nothing was delivered.
    return res.status(503).json({ ok: false, message: "The contact form isn't connected to an email service yet, so your message was not sent." });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: clean.email,
        subject: `New website enquiry from ${clean.name}`,
        text: `Name: ${clean.name}\nEmail: ${clean.email}\nPhone: ${clean.phone || "-"}\nService: ${clean.service || "-"}\n\n${clean.message}`,
        html: `<p><strong>Name:</strong> ${esc(clean.name)}<br><strong>Email:</strong> ${esc(clean.email)}<br><strong>Phone:</strong> ${esc(clean.phone || "-")}<br><strong>Service:</strong> ${esc(clean.service || "-")}</p><p>${esc(clean.message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!r.ok) {
      console.error("Contact email provider error", r.status);
      return res.status(502).json({ ok: false, message: "We couldn't deliver your message right now." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact email error", err);
    return res.status(502).json({ ok: false, message: "We couldn't deliver your message right now." });
  }
}
