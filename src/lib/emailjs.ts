import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export interface ContactEmailParams {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

/**
 * Sends the contact form directly to your configured EmailJS service.
 *
 * IMPORTANT: the keys below (from_name, from_email, subject, message,
 * reply_to) are the exact merge-tag names your EmailJS template must use —
 * {{from_name}}, {{from_email}}, {{subject}}, {{message}} in the template
 * body/subject, and reply_to wired into the template's "Reply To" setting.
 * If a field isn't showing up in the email you receive, the template is
 * missing that tag — this file sending the value correctly isn't enough
 * on its own, the template has to actually reference it.
 */
export async function sendContactEmail(
  params: ContactEmailParams,
): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      "EmailJS is not configured — check NEXT_PUBLIC_EMAILJS_SERVICE_ID, " +
        "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.local",
    );
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      // These four keys must match your EmailJS template's merge tags
      // exactly: {{name}}, {{email}}, {{subject}}, {{message}} (confirmed
      // against your actual template's Content tab) — not from_name/
      // from_email, which is what caused name and email to show up blank.
      name: params.from_name,
      email: params.from_email,
      subject: params.subject,
      message: params.message,
    },
    { publicKey: PUBLIC_KEY },
  );
}
