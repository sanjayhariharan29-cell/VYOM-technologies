export type ChatRole = "user" | "assistant";

export type ChatMessageInput = {
  role: ChatRole;
  content: string;
};

export class LlmUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LlmUnavailableError";
  }
}

type LlmProvider = "anthropic" | "gemini";

function getLlmConfig(): {
  provider: LlmProvider;
  apiKey: string;
  model: string;
} {
  const rawProvider = (process.env.LLM_PROVIDER ?? "gemini").trim().toLowerCase();
  const apiKey = process.env.LLM_API_KEY?.trim() ?? "";

  if (!apiKey) {
    throw new LlmUnavailableError("LLM_API_KEY is not configured.");
  }

  if (rawProvider === "anthropic") {
    return {
      provider: "anthropic",
      apiKey,
      model: process.env.LLM_MODEL?.trim() || "claude-3-5-haiku-latest",
    };
  }

  if (rawProvider === "gemini") {
    const rawModel = process.env.LLM_MODEL?.trim() || "gemini-3.5-flash-lite";
    return {
      provider: "gemini",
      apiKey,
      model: rawModel.replace(/^models\//, ""),
    };
  }

  throw new LlmUnavailableError(`Unsupported LLM_PROVIDER: ${rawProvider}`);
}

async function* readSseDataLines(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (line.startsWith("data:")) {
          const data = line.slice(5).trim();
          if (data && data !== "[DONE]") {
            yield data;
          }
        }
      }
    }

    if (buffer.startsWith("data:")) {
      const data = buffer.slice(5).trim();
      if (data && data !== "[DONE]") {
        yield data;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

async function* streamAnthropic(
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: ChatMessageInput[]
): AsyncGenerator<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 400,
      temperature: 0.4,
      stream: true,
      system: systemPrompt,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  if (!response.ok || !response.body) {
    throw new LlmUnavailableError(
      `Anthropic request failed with status ${response.status}.`
    );
  }

  for await (const raw of readSseDataLines(response.body)) {
    try {
      const parsed = JSON.parse(raw) as {
        type?: string;
        delta?: { type?: string; text?: string };
      };
      if (
        parsed.type === "content_block_delta" &&
        parsed.delta?.type === "text_delta" &&
        typeof parsed.delta.text === "string"
      ) {
        yield parsed.delta.text;
      }
    } catch {
      // Ignore non-JSON keepalive lines
    }
  }
}

async function* streamGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: ChatMessageInput[]
): AsyncGenerator<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:streamGenerateContent?alt=sse`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        maxOutputTokens: 400,
        temperature: 0.4,
      },
    }),
  });

  if (!response.ok || !response.body) {
    throw new LlmUnavailableError(
      `Gemini request failed with status ${response.status}.`
    );
  }

  for await (const raw of readSseDataLines(response.body)) {
    try {
      const parsed = JSON.parse(raw) as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string }>;
          };
        }>;
      };
      const parts = parsed.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (typeof part.text === "string" && part.text.length > 0) {
          yield part.text;
        }
      }
    } catch {
      // Ignore malformed SSE chunks
    }
  }
}

export async function* streamLlmReply(
  systemPrompt: string,
  messages: ChatMessageInput[]
): AsyncGenerator<string> {
  const { provider, apiKey, model } = getLlmConfig();

  if (provider === "anthropic") {
    yield* streamAnthropic(apiKey, model, systemPrompt, messages);
    return;
  }

  yield* streamGemini(apiKey, model, systemPrompt, messages);
}
