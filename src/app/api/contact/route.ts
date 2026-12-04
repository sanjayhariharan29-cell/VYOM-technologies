import type { NextRequest } from "next/server";
import { z } from "zod";
import { MailerConfigError, sendContactEmails } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

const contactSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1, "Name is required.").max(120, "Name is too long.")),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(
      z
        .string()
        .email("Please provide a valid email address.")
        .max(254, "Email address is too long.")
    ),
  industry: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(120))
    .optional(),
  projectType: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(120))
    .optional(),
  timeline: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(80))
    .optional(),
  features: z
    .array(z.string().transform(sanitizeText).pipe(z.string().min(1).max(80)))
    .max(12)
    .optional(),
  message: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(2000, "Message must be 2,000 characters or fewer."))
    .optional()
    .default(""),
  website: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const rate = checkRateLimit(request, "contact", {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rate.allowed) {
    return Response.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot field check: silently accept bot submissions without sending email
  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return Response.json(
      {
        ok: true,
        message:
          "Message received. We will review your brief and get back to you within [YOUR REPLY TIME].",
      },
      { status: 200 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return Response.json(
      { error: firstIssue?.message || "Please check your details and try again." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const resolvedProjectType = data.projectType || data.industry || "General inquiry";

  try {
    await sendContactEmails({
      name: data.name,
      email: data.email,
      message: data.message,
      projectType: resolvedProjectType,
      timeline: data.timeline,
      features: data.features,
      source: "contact-form",
    });

    // Log only that a message was received (no personal data)
    console.info("[Vyom Contact] Message received.", {
      receivedAt: new Date().toISOString(),
    });

    return Response.json(
      {
        ok: true,
        message:
          "Message received. We will review your brief and get back to you within [YOUR REPLY TIME].",
      },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof MailerConfigError) {
      console.error("[Vyom Contact] Email service is not configured.");
      return Response.json(
        {
          error:
            "Email delivery is not configured yet. Please retry shortly or reach us on WhatsApp.",
        },
        { status: 503 }
      );
    }

    console.error("[Vyom Contact] Email delivery failed.");
    return Response.json(
      {
        error:
          "We could not send your message right now. Your details are still here—please retry or use WhatsApp.",
      },
      { status: 502 }
    );
  }
}
