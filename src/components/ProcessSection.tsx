import React from "react";
import { siteContent } from "@/data/content";
import { ScrollReveal } from "./ScrollReveal";

export function ProcessSection() {
  return (
    <section id="process" className="bg-band-light py-20 sm:py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        <ScrollReveal className="max-w-[680px] mb-14">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-3">
            <span
              className="inline-block w-2 h-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{siteContent.process.eyebrow}</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] [text-wrap:balance] text-ink">
            {siteContent.process.heading}
          </h2>
        </ScrollReveal>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {siteContent.process.stages.map((item, index) => (
            <li key={item.stage} className="relative pt-6">
              {/* 2px blue top line with dot */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute -top-[5px] left-0 w-3 h-3 rounded-full ring-4 ring-band-light ${
                  item.isFirst ? "bg-amber" : "bg-accent"
                }`}
              />

              <ScrollReveal delayMs={index * 55}>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent mb-2">
                  {item.stage}
                </p>
                <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.6] text-muted">
                  {item.description}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
