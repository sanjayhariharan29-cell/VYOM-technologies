import React from "react";
import { siteContent, type ServiceItem, type ServiceTone } from "@/data/content";
import { OrbitStage } from "./OrbitStage";
import { ScrollReveal } from "./ScrollReveal";

function ServiceIcon({
  icon,
  tone,
}: {
  icon: ServiceItem["icon"];
  tone: ServiceTone;
}) {
  const strokeColor =
    tone === "blue" || tone === "navy" ? "#FFFFFF" : "#0F1B2D";

  if (icon === "apps") {
    return (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Web applications icon"
      >
        <rect
          x="3.5"
          y="5"
          width="25"
          height="22"
          rx="3"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <path
          d="M3.5 11H28.5"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <rect
          x="8"
          y="15"
          width="8"
          height="8"
          rx="1.5"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <circle cx="22.5" cy="19" r="2.5" fill="#F2A93B" />
      </svg>
    );
  }

  if (icon === "apis") {
    return (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="APIs and backends icon"
      >
        <rect
          x="4.5"
          y="5.5"
          width="23"
          height="7.5"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <rect
          x="4.5"
          y="19"
          width="23"
          height="7.5"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <path
          d="M16 13V19"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <circle cx="9.5" cy="9.25" r="1.75" fill="#F2A93B" />
        <circle cx="9.5" cy="22.75" r="1.5" fill={strokeColor} />
      </svg>
    );
  }

  if (icon === "websites") {
    return (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Business websites icon"
      >
        <circle
          cx="16"
          cy="16"
          r="11.5"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="5.5"
          ry="11.5"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M5 16H27"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <circle cx="24" cy="8.5" r="2.25" fill="#F2A93B" />
      </svg>
    );
  }

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cloud and maintenance icon"
    >
      <path
        d="M9.5 23.5H23C25.7614 23.5 28 21.2614 28 18.5C28 15.9255 26.0546 13.8054 23.5535 13.5305C22.6414 9.78246 19.2611 7 15.25 7C10.5556 7 6.75 10.8056 6.75 15.5C6.75 15.8626 6.7727 16.22 6.8168 16.5707C5.18939 17.2469 4 18.8511 4 20.725C4 22.2576 5.24241 23.5 6.775 23.5H9.5Z"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17" r="2.25" fill="#F2A93B" />
    </svg>
  );
}

const toneClasses: Record<ServiceTone, string> = {
  blue: "bg-accent text-white border border-accent",
  white: "bg-surface text-ink border border-border",
  "light-blue": "bg-band-light text-ink border border-border",
  navy: "bg-navy text-white border border-navy",
};

const descriptionClasses: Record<ServiceTone, string> = {
  blue: "text-white/90",
  white: "text-muted",
  "light-blue": "text-muted",
  navy: "text-navy-muted",
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-canvas py-20 sm:py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        <ScrollReveal className="max-w-[680px] mb-12">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-3">
            <span
              className="inline-block w-2 h-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{siteContent.services.eyebrow}</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] [text-wrap:balance] text-ink">
            {siteContent.services.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-col gap-5">
            {siteContent.services.items.map((service, index) => {
              const desktopStagger =
                service.span === "wide"
                  ? "lg:w-full"
                  : index % 2 === 1
                  ? "lg:w-[90%] lg:ml-auto"
                  : "lg:w-[90%]";

              return (
                <ScrollReveal
                  key={service.id}
                  delayMs={index * 60}
                  className={desktopStagger}
                >
                  <article
                    className={`${toneClasses[service.tone]} rounded-[12px] p-7 sm:p-8 flex flex-col justify-between min-h-[210px] card-lift`}
                  >
                    <div className="mb-8">
                      <ServiceIcon icon={service.icon} tone={service.tone} />
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] mb-2.5">
                        {service.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base leading-[1.6] ${descriptionClasses[service.tone]}`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <aside
            aria-label="Interactive product architecture stage"
            className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="bg-navy rounded-[12px] p-3">
              <OrbitStage compact />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
