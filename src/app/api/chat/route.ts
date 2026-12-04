import type { NextRequest } from "next/server";
import { z } from "zod";
import { VYOM_SYSTEM_PROMPT } from "@/lib/chatPrompt";
import { LlmUnavailableError, streamLlmReply } from "@/lib/llm";
import { MailerConfigError, sendContactEmails } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";

const LEAD_MARKER = "[[VYOM_LEAD:";

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(1, "Message cannot be empty.")
        .max(500, "Messages are limited to 500 characters.")
    ),
});

const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1, "At least one message is required.")
    .max(30),
  website: z.string().optional(),
});

const leadPayloadSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1).max(120)),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(z.string().email().max(254)),
  description: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(1).max(1000)),
});

function extractLeadFromMarker(raw: string) {
  const startIdx = raw.indexOf(LEAD_MARKER);
  if (startIdx === -1) return null;

  const afterStart = raw.slice(startIdx + LEAD_MARKER.length);
  const endIdx = afterStart.indexOf("]]");
  const jsonCandidate =
    endIdx === -1 ? afterStart.trim() : afterStart.slice(0, endIdx).trim();

  try {
    const parsedJson = JSON.parse(jsonCandidate) as unknown;
    const validated = leadPayloadSchema.safeParse(parsedJson);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  const rate = checkRateLimit(request, "chat", {
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });

  if (!rate.allowed) {
    return Response.json(
      { error: "Too many messages. Please wait a moment and try again." },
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

  // Honeypot check: silently return without invoking LLM
  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return new Response("Thanks for reaching out.", {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const parsed = chatRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return Response.json(
      { error: firstIssue?.message || "Invalid chat message." },
      { status: 400 }
    );
  }

  // Keep only the last 10 messages
  const recentMessages = parsed.data.messages.slice(-10);
  const latest = recentMessages[recentMessages.length - 1];
  if (!latest || latest.role !== "user") {
    return Response.json(
      { error: "The latest message must be from the user." },
      { status: 400 }
    );
  }

  const generator = streamLlmReply(VYOM_SYSTEM_PROMPT, recentMessages);

  let firstStep: IteratorResult<string>;
  try {
    firstStep = await generator.next();
  } catch (err) {
    if (err instanceof LlmUnavailableError) {
      console.warn("[Vyom Chat] Assistant unavailable:", err.message);
    } else {
      console.error("[Vyom Chat] Upstream LLM request failed.");
    }
    return Response.json(
      { error: "The assistant is unavailable right now" },
      { status: 503 }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let pendingBuffer = "";
      let capturingLead = false;
      let leadBuffer = "";

      const processTextChunk = (chunk: string) => {
        if (!chunk) return;

        if (capturingLead) {
          leadBuffer += chunk;
          return;
        }

        pendingBuffer += chunk;
        const markerIndex = pendingBuffer.indexOf(LEAD_MARKER);

        if (markerIndex !== -1) {
          const safeText = pendingBuffer.slice(0, markerIndex);
          if (safeText) {
            controller.enqueue(encoder.encode(safeText));
          }
          capturingLead = true;
          leadBuffer = pendingBuffer.slice(markerIndex);
          pendingBuffer = "";
          return;
        }

        const safeCutoff = pendingBuffer.length - (LEAD_MARKER.length - 1);
        if (safeCutoff > 0) {
          controller.enqueue(
            encoder.encode(pendingBuffer.slice(0, safeCutoff))
          );
          pendingBuffer = pendingBuffer.slice(safeCutoff);
        }
      };

      try {
        if (!firstStep.done && firstStep.value) {
          processTextChunk(firstStep.value);
        }

        while (true) {
          const step = await generator.next();
          if (step.done) break;
          if (step.value) {
            processTextChunk(step.value);
          }
        }

        if (!capturingLead && pendingBuffer) {
          controller.enqueue(encoder.encode(pendingBuffer));
          pendingBuffer = "";
        }

        if (capturingLead && leadBuffer) {
          const lead = extractLeadFromMarker(leadBuffer);
          if (lead) {
            try {
              await sendContactEmails({
                name: lead.name,
                email: lead.email,
                message: lead.description,
                projectType: "AI Assistant Quote Request",
                source: "chatbot",
              });
              console.info("[Vyom Chat] Lead email forwarded.");
            } catch (err) {
              if (err instanceof MailerConfigError) {
                console.warn("[Vyom Chat] Mailer not configured for lead.");
              } else {
                console.error("[Vyom Chat] Failed to forward lead email.");
              }
              controller.enqueue(
                encoder.encode(
                  "\n\n(Email delivery is not configured yet—please use WhatsApp or the contact form below so we don't miss your note.)"
                )
              );
            }
          }
        }

        console.info("[Vyom Chat] Reply streamed.");
      } catch {
        console.error("[Vyom Chat] Stream interrupted.");
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
