"use client";

import React, { useEffect, useState } from "react";
import { siteContent } from "@/data/content";
import { useOrbitScroll } from "./OrbitScrollProvider";

export function StickyStartButton() {
  const { reducedMotion, briefStep } = useOrbitScroll();
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    const contactEl = document.getElementById("contact");

    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setPastHero(!entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    const contactObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setAtContact(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (contactEl) contactObserver.observe(contactEl);

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !atContact;

  if (!visible) return null;

  const handleOpenBrief = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    const focusTargetId =
      briefStep === 1
        ? "contact-industry"
        : briefStep === 2
        ? "contact-message"
        : "contact-name";

    window.setTimeout(() => {
      document.getElementById(focusTargetId)?.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 450);
  };

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40">
      <button
        type="button"
        onClick={handleOpenBrief}
        className="bg-amber hover:bg-amber-hover text-ink font-semibold text-sm px-5 min-h-[48px] inline-flex items-center gap-2 rounded-[6px] border border-ink/15 shadow-lg transition-colors cursor-pointer"
      >
        <span>{siteContent.nav.cta.label}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
