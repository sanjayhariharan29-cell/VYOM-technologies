import { Resend } from "resend";

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailerConfigError";
  }
}

export type ContactEmailInput = {
  name: string;
  email: string;
  message: string;
  projectType?: string;
  timeline?: string;
  features?: string[];
  source?: "contact-form" | "chatbot";
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getMailerConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    throw new MailerConfigError(
      "Missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL."
    );
  }

  return { apiKey, toEmail, fromEmail };
}

export async function sendContactEmails(input: ContactEmailInput) {
  const { apiKey, toEmail, fromEmail } = getMailerConfig();
  const resend = new Resend(apiKey);

  const projectType = input.projectType?.trim() || "General inquiry";
  const timeline = input.timeline?.trim() || "Not specified";
  const featuresList =
    input.features && input.features.length > 0
      ? input.features.join(", ")
      : "None selected";
  const messageText = input.message.trim() || "(No additional message provided)";
  const sourceLabel =
    input.source === "chatbot" ? "AI Assistant Lead" : "Website Contact Brief";

  const teamSubject = `[Vyom] ${sourceLabel}: ${projectType}`;
  const teamText = [
    `Source: ${sourceLabel}`,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Project type: ${projectType}`,
    `Timeline: ${timeline}`,
    `Features: ${featuresList}`,
    "",
    "Message:",
    messageText,
  ].join("\n");

  const teamHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0F1B2D; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #0F1B2D;">New ${escapeHtml(sourceLabel)}</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; color: #3D4D63; width: 130px;"><strong>Name</strong></td><td style="padding: 6px 0;">${escapeHtml(input.name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #3D4D63;"><strong>Email</strong></td><td style="padding: 6px 0;">${escapeHtml(input.email)}</td></tr>
        <tr><td style="padding: 6px 0; color: #3D4D63;"><strong>Project type</strong></td><td style="padding: 6px 0;">${escapeHtml(projectType)}</td></tr>
        <tr><td style="padding: 6px 0; color: #3D4D63;"><strong>Timeline</strong></td><td style="padding: 6px 0;">${escapeHtml(timeline)}</td></tr>
        <tr><td style="padding: 6px 0; color: #3D4D63;"><strong>Features</strong></td><td style="padding: 6px 0;">${escapeHtml(featuresList)}</td></tr>
      </table>
      <div style="background: #F4F7FB; border: 1px solid #D5DEEA; border-radius: 8px; padding: 14px;">
        <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; color: #3D4D63;"><strong>Message</strong></p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(messageText)}</p>
      </div>
    </div>
  `;

  const teamResult = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: input.email,
    subject: teamSubject,
    text: teamText,
    html: teamHtml,
  });

  if (teamResult.error) {
    throw new Error(teamResult.error.message || "Failed to deliver inquiry.");
  }

  // Send automatic visitor confirmation email
  const confirmationText =
    "Thanks for contacting Vyom Technology. We have your message and will reply within [YOUR REPLY TIME].";

  const confirmationHtml = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0F1B2D; line-height: 1.6; max-width: 560px;">
      <p style="margin: 0 0 12px;">Hi ${escapeHtml(input.name)},</p>
      <p style="margin: 0 0 16px;">${escapeHtml(confirmationText)}</p>
      <p style="margin: 0; color: #3D4D63; font-size: 14px;">Vyom Technology — Software with no ceiling</p>
    </div>
  `;

  const visitorResult = await resend.emails.send({
    from: fromEmail,
    to: [input.email],
    subject: "Thanks for contacting Vyom Technology",
    text: confirmationText,
    html: confirmationHtml,
  });

  if (visitorResult.error) {
    // Log only status without personal data so primary lead delivery isn't lost on sandbox sender limits
    console.warn("[Vyom Mailer] Visitor confirmation email was not sent.");
  }
}
