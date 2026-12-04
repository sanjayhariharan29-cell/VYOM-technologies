"use client";

import React, { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";

const LazyChatPanel = dynamic(() => import("./ChatPanel"), {
  ssr: false,
});

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  }, []);

  return (
    <div className="relative flex flex-col items-end gap-3">
      {isOpen && <LazyChatPanel onClose={handleClose} />}

      <button
        ref={launcherRef}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={
          isOpen
            ? "Close Vyom Technology AI assistant"
            : "Open Vyom Technology AI assistant"
        }
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-14 h-14 rounded-full bg-navy hover:bg-navy-card text-white border-2 border-bright-blue shadow-lg inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        {isOpen ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5.5 5.5L16.5 16.5M16.5 5.5L5.5 16.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="6"
              width="16"
              height="12"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <path
              d="M12 3V6"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <circle cx="9.5" cy="12" r="1.5" fill="#F2A93B" />
            <circle cx="14.5" cy="12" r="1.5" fill="#FFFFFF" />
          </svg>
        )}
      </button>
    </div>
  );
}
