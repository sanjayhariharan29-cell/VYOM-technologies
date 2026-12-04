import React from "react";
import { siteContent } from "@/data/content";
import { projects, type ProjectPreviewVariant } from "@/data/projects";
import { ScrollReveal } from "./ScrollReveal";

function AbstractUiPreview({ variant }: { variant: ProjectPreviewVariant }) {
  if (variant === "portal") {
    return (
      <div
        aria-hidden="true"
        className="h-44 w-full bg-navy p-4 flex flex-col gap-3 border-b border-border"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber" />
            <span className="w-12 h-2 rounded-[3px] bg-navy-chip" />
          </div>
          <span className="w-10 h-4 rounded-[4px] bg-accent" />
        </div>
        <div className="grid grid-cols-[1fr_2.2fr] gap-3 flex-1">
          <div className="bg-navy-card rounded-[6px] p-2.5 flex flex-col gap-2">
            <span className="w-full h-2.5 rounded-[3px] bg-accent" />
            <span className="w-4/5 h-2 rounded-[3px] bg-navy-chip" />
            <span className="w-3/5 h-2 rounded-[3px] bg-navy-chip" />
            <span className="mt-auto w-full h-3 rounded-[3px] bg-navy-line" />
          </div>
          <div className="bg-navy-card rounded-[6px] p-2.5 flex flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              <span className="h-8 rounded-[4px] bg-band-light" />
              <span className="h-8 rounded-[4px] bg-navy-chip" />
              <span className="h-8 rounded-[4px] bg-navy-chip" />
            </div>
            <div className="flex-1 rounded-[4px] bg-navy p-2 flex flex-col justify-between">
              <span className="w-2/3 h-2 rounded-[3px] bg-bright-blue" />
              <span className="w-full h-2 rounded-[3px] bg-navy-chip" />
              <span className="w-4/5 h-2 rounded-[3px] bg-navy-chip" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "pipeline") {
    return (
      <div
        aria-hidden="true"
        className="h-44 w-full bg-band-light p-4 flex flex-col justify-between border-b border-border"
      >
        <div className="flex items-center justify-between">
          <span className="w-20 h-3 rounded-[4px] bg-navy" />
          <span className="w-14 h-3 rounded-[4px] bg-accent" />
        </div>
        <div className="grid grid-cols-3 gap-2.5 items-center my-auto">
          <div className="bg-white border border-border rounded-[6px] p-2.5 flex flex-col gap-1.5">
            <span className="w-3 h-3 rounded-full bg-accent" />
            <span className="w-full h-2 rounded-[3px] bg-navy" />
            <span className="w-2/3 h-2 rounded-[3px] bg-border" />
          </div>
          <div className="bg-navy rounded-[6px] p-2.5 flex flex-col gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber" />
            <span className="w-full h-2 rounded-[3px] bg-white" />
            <span className="w-2/3 h-2 rounded-[3px] bg-navy-chip" />
          </div>
          <div className="bg-accent rounded-[6px] p-2.5 flex flex-col gap-1.5">
            <span className="w-3 h-3 rounded-full bg-white" />
            <span className="w-full h-2 rounded-[3px] bg-white" />
            <span className="w-2/3 h-2 rounded-[3px] bg-bright-blue" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex-1 h-2 rounded-[3px] bg-navy" />
          <span className="w-8 h-2 rounded-[3px] bg-accent" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="h-44 w-full bg-navy p-4 flex flex-col gap-3 border-b border-border"
    >
      <div className="bg-white rounded-[6px] p-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-accent" />
          <span className="w-16 h-2.5 rounded-[3px] bg-navy" />
        </div>
        <span className="w-12 h-4 rounded-[4px] bg-band-light" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 flex-1">
        <div className="bg-accent rounded-[6px] p-3 flex flex-col justify-between">
          <span className="w-3/4 h-2.5 rounded-[3px] bg-white" />
          <span className="w-1/2 h-2 rounded-[3px] bg-band-light" />
          <span className="w-12 h-4 rounded-[4px] bg-amber" />
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex-1 bg-navy-card rounded-[6px] p-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-[4px] bg-band-light shrink-0" />
            <div className="flex-1 flex flex-col gap-1">
              <span className="w-full h-2 rounded-[3px] bg-white" />
              <span className="w-2/3 h-1.5 rounded-[3px] bg-navy-chip" />
            </div>
          </div>
          <div className="flex-1 bg-navy-card rounded-[6px] p-2.5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-[4px] bg-bright-blue shrink-0" />
            <div className="flex-1 flex flex-col gap-1">
              <span className="w-full h-2 rounded-[3px] bg-white" />
              <span className="w-1/2 h-1.5 rounded-[3px] bg-navy-chip" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="bg-canvas py-20 sm:py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        <ScrollReveal className="max-w-[680px] mb-12">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-3">
            <span
              className="inline-block w-2 h-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{siteContent.work.eyebrow}</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] [text-wrap:balance] text-ink">
            {siteContent.work.heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delayMs={index * 65}>
              <article className="h-full bg-surface border border-border rounded-[12px] overflow-hidden flex flex-col card-lift">
                <AbstractUiPreview variant={project.previewVariant} />

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent mb-2">
                    {project.client}
                  </p>
                  <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-ink mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-muted mb-6 flex-1">
                    {project.description}
                  </p>

                  <ul
                    aria-label={`Technology stack for ${project.title}`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.stack.map((item) => (
                      <li
                        key={`${project.id}-${item}`}
                        className="bg-band-light text-ink text-xs font-medium px-2.5 py-1 rounded-[6px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
