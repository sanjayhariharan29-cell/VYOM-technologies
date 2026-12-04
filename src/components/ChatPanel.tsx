"use client";

import React, { useEffect, useRef, useState, type FormEvent } from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useOrbitScroll } from "./OrbitScrollProvider";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const STARTER_PROMPTS = [
  "What do you build?",
  "How does a project work?",
  "I want a quote",
] as const;

const INITIAL_ASSISTANT_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I am the Vyom Technology assistant. Ask about our services, five-stage process, or tech stack, or ask for a quote to share your project details.",
};

type ChatPanelProps = {
  onClose: () => void;
};

export default function ChatPanel({ onClose }: ChatPanelProps) {
  const { reducedMotion } = useOrbitScroll();
  const [messages, setMessages] = useState<Message[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [input, setInput] = useState("");
  const [website, setWebsite] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);
  const whatsappUrl = getWhatsAppUrl();

  const hasUserMessages = messages.some((m) => m.role === "user");

  // Focus input on mount and trap keyboard focus + Escape inside dialog
  useEffect(() => {
    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const dialogEl = dialogRef.current;
      if (!dialogEl) return;

      const focusables = Array.from(
        dialogEl.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, isStreaming, unavailable, reducedMotion]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim().slice(0, 500);
    if (!trimmed || isStreaming) return;

    const userMsg: Message = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    const recentPayload = nextHistory
      .filter((m) => m.id !== "welcome")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    const assistantMsgId = `assistant-${nextIdRef.current++}`;
    setMessages([
      ...nextHistory,
      { id: assistantMsgId, role: "assistant", content: "" },
    ]);
    setInput("");
    setUnavailable(false);
    setIsStreaming(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: recentPayload,
          website,
        }),
      });

      if (!response.ok || !response.body) {
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantMsgId)
        );
        setUnavailable(true);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let receivedAnyText = false;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value, { stream: true });
        if (!chunkText) continue;

        receivedAnyText = true;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? { ...m, content: m.content + chunkText }
              : m
          )
        );
      }

      if (!receivedAnyText) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
        setUnavailable(true);
      }
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
      setUnavailable(true);
    } finally {
      setIsStreaming(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleGoToContactForm() {
    onClose();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    window.setTimeout(() => {
      document.getElementById("contact-industry")?.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 400);
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vyom-chat-title"
      className="w-[min(calc(100vw-2rem),380px)] h-[min(72vh,520px)] rounded-[12px] bg-navy border border-navy-line shadow-2xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="bg-navy-card border-b border-navy-line px-4 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-amber shrink-0"
          />
          <div>
            <h2
              id="vyom-chat-title"
              className="font-display font-semibold text-sm text-white leading-tight"
            >
              Vyom Assistant
            </h2>
            <p className="text-[11px] text-navy-subtle">
              Services, process &amp; tech stack
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant dialog"
          className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-[6px] text-navy-muted hover:text-white hover:bg-navy transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4L12 12M12 4L4 12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* AI Notice */}
      <p className="bg-navy-card/60 border-b border-navy-line/70 px-4 py-2 text-[11px] leading-[1.45] text-navy-subtle shrink-0">
        AI assistant. Replies may be imperfect. For anything important, message
        us on WhatsApp.
      </p>

      {/* Message history */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => {
          if (msg.role === "assistant" && !msg.content && isStreaming) {
            return null;
          }
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-[12px] px-3.5 py-2.5 text-sm leading-[1.5] whitespace-pre-wrap ${
                  isUser
                    ? "bg-accent text-white"
                    : "bg-navy-card border border-navy-line text-navy-muted"
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isStreaming &&
          messages[messages.length - 1]?.role === "assistant" &&
          messages[messages.length - 1]?.content === "" && (
            <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
              <div className="bg-navy-card border border-navy-line rounded-[12px] px-4 py-3 inline-flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-amber ${
                    reducedMotion ? "" : "animate-pulse"
                  }`}
                />
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-navy-muted ${
                    reducedMotion ? "" : "animate-pulse [animation-delay:150ms]"
                  }`}
                />
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-navy-subtle ${
                    reducedMotion ? "" : "animate-pulse [animation-delay:300ms]"
                  }`}
                />
              </div>
            </div>
          )}

        {/* Starter chips */}
        {!hasUserMessages && !isStreaming && (
          <div
            role="group"
            aria-label="Suggested questions"
            className="flex flex-wrap gap-2 pt-1"
          >
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                className="min-h-[36px] px-3 py-1.5 rounded-[6px] bg-navy-chip hover:bg-accent border border-navy-line text-xs font-medium text-white transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Graceful unavailable fallback */}
        {unavailable && (
          <div
            role="alert"
            className="rounded-[12px] bg-navy-card border border-amber p-3.5 space-y-2.5"
          >
            <p className="text-xs sm:text-sm font-medium text-amber">
              The assistant is unavailable right now.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 rounded-[6px] bg-amber hover:bg-amber-hover text-ink text-xs font-semibold inline-flex items-center transition-colors"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={handleGoToContactForm}
                className="min-h-[40px] px-3 rounded-[6px] border border-navy-line hover:border-bright-blue text-white text-xs font-semibold inline-flex items-center transition-colors cursor-pointer"
              >
                Use contact form
              </button>
            </div>
          </div>
        )}

        <div ref={listEndRef} />
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-navy-line bg-navy-card p-3 shrink-0"
      >
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="chat-website">Website</label>
          <input
            id="chat-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="vyom-chat-input" className="sr-only">
            Ask a question about Vyom Technology
          </label>
          <input
            ref={inputRef}
            id="vyom-chat-input"
            type="text"
            maxLength={500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, stack, or quote..."
            disabled={isStreaming}
            className="flex-1 min-w-0 min-h-[44px] px-3.5 rounded-[6px] bg-navy border border-navy-line text-white placeholder:text-navy-subtle/75 text-sm focus:border-bright-blue"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            className="min-h-[44px] px-4 rounded-[6px] bg-amber hover:bg-amber-hover disabled:opacity-60 text-ink font-semibold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            Send
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-navy-subtle">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-muted hover:text-white underline underline-offset-2 transition-colors"
          >
            Talk to us on WhatsApp
          </a>
          {input.length > 350 && <span>{input.length}/500</span>}
        </div>
      </form>
    </div>
  );
}
