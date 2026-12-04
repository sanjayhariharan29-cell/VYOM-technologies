import React from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ChatWidget } from "./ChatWidget";

export function ChatBubbleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 6.5C4.5 5.11929 5.61929 4 7 4H17C18.3807 4 19.5 5.11929 19.5 6.5V14.5C19.5 15.8807 18.3807 17 17 17H9.5L5.2 20.1C4.86924 20.3389 4.5 20.1025 4.5 19.6948V6.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 9.5H15.5M8.5 12.5H13"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WhatsAppButton() {
  const href = getWhatsAppUrl();

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex flex-col items-end gap-3">
      <ChatWidget />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vyom on WhatsApp"
        className="w-14 h-14 rounded-full bg-accent hover:bg-accent-hover text-white border-2 border-amber shadow-lg inline-flex items-center justify-center transition-colors"
      >
        <ChatBubbleIcon />
      </a>
    </div>
  );
}
