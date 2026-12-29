import { Resend } from "resend";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_LENGTHS = { name: 100, email: 254, phone: 30, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const toSingleLine = (text) => text.replace(/\s+/g, " ");

export async function POST(req) {
  const retryAfter = checkRateLimit(req, {
    name: "contact",
    perIp: 5,
    total: 30,
    windowMs: 10 * 60 * 1000,
  });
  if (retryAfter) {
    return Response.json(
      { error: "Too many messages sent. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON format" }, { status: 400 });
  }

  const fields = {};
  for (const [field, maxLength] of Object.entries(MAX_LENGTHS)) {
    const value = body?.[field] ?? "";
    if (typeof value !== "string" || value.length > maxLength) {
      return Response.json(
        { error: `The ${field} must be ${maxLength} characters or fewer.` },
        { status: 400 }
      );
    }
    fields[field] = value.trim();
  }

  const { name, email, phone, subject, message } = fields;

  if (!name || !email || !message) {
    return Response.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    if (!process.env.RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY in environment variables");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    // Resend reports failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "edwingichira801@gmail.com",
      replyTo: email,
      subject: toSingleLine(subject || `Contact Form Submission from ${name}`),
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone) || "N/A"}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
      `,
    });
    if (error) throw new Error(error.message);

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return Response.json(
      { error: "Your message couldn't be sent. Please try again later." },
      { status: 500 }
    );
  }
}
