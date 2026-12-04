import React from "react";
import { siteContent } from "@/data/content";
import { ScrollReveal } from "./ScrollReveal";
import { TiltCard } from "./TiltCard";

type WhyIconType = (typeof siteContent.whyVyom.points)[number]["icon"];

function WhyIcon({ icon }: { icon: WhyIconType }) {
  if (icon === "team") {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        role="img"
        aria-label="Single integrated team icon"
      >
        <rect
          x="3.5"
          y="4.5"
          width="21"
          height="19"
          rx="3"
          stroke="#0F1B2D"
          strokeWidth="1.75"
        />
        <path d="M14 4.5V23.5M3.5 14H24.5" stroke="#0F1B2D" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="2.75" fill="#F2A93B" />
      </svg>
    );
  }

  if (icon === "demo") {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        role="img"
        aria-label="Working demos icon"
      >
        <rect
          x="3.5"
          y="5"
          width="21"
          height="18"
          rx="3"
          stroke="#0F1B2D"
          strokeWidth="1.75"
        />
        <path
          d="M11.5 10.5L18.5 14L11.5 17.5V10.5Z"
          stroke="#0F1B2D"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="20.5" cy="8.5" r="2" fill="#F2A93B" />
      </svg>
    );
  }

  if (icon === "code") {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        role="img"
        aria-label="Code ownership icon"
      >
        <path
          d="M9.5 9L4.5 14L9.5 19M18.5 9L23.5 14L18.5 19"
          stroke="#0F1B2D"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="14" r="2.5" fill="#F2A93B" />
      </svg>
    );
  }

  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      role="img"
      aria-label="Support after launch icon"
    >
      <circle cx="14" cy="14" r="9.5" stroke="#0F1B2D" strokeWidth="1.75" />
      <path
        d="M14 9.5V14L17 16"
        stroke="#0F1B2D"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="21" cy="7" r="2.25" fill="#F2A93B" />
    </svg>
  );
}

export function WhyVyomSection() {
  return (
    <section
      id="why-vyom"
      className="bg-surface border-t border-border py-20 sm:py-24"
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <ScrollReveal className="max-w-[680px] mb-12">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-3">
            <span
              className="inline-block w-2 h-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{siteContent.whyVyom.eyebrow}</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] [text-wrap:balance] text-ink">
            {siteContent.whyVyom.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteContent.whyVyom.points.map((point, index) => (
            <ScrollReveal key={point.id} delayMs={index * 60}>
              <TiltCard className="h-full">
                <article className="h-full bg-canvas border border-border rounded-[12px] p-6 flex flex-col justify-between gap-6">
                  <div>
                    <WhyIcon icon={point.icon} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg tracking-[-0.02em] text-ink mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-muted">
                      {point.description}
                    </p>
                  </div>
                </article>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
