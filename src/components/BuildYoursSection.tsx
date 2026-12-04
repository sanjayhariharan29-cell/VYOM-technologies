"use client";

import React, { useRef, useState } from "react";
import { siteContent } from "@/data/content";
import { useOrbitScroll, type IndustryId } from "./OrbitScrollProvider";
import { ScrollReveal } from "./ScrollReveal";
import { TiltCard } from "./TiltCard";

type RetailFilter = "all" | "low" | "ready";

type RetailRow = {
  id: string;
  code: string;
  name: string;
  state: "low" | "ready";
};

const INITIAL_RETAIL_ROWS: RetailRow[] = [
  { id: "r1", code: "[SKU-01]", name: "Sample Item Alpha", state: "low" },
  { id: "r2", code: "[SKU-02]", name: "Sample Item Beta", state: "ready" },
  { id: "r3", code: "[SKU-03]", name: "Sample Item Gamma", state: "low" },
];

function RetailMockup() {
  const [filter, setFilter] = useState<RetailFilter>("all");
  const [rows, setRows] = useState<RetailRow[]>(INITIAL_RETAIL_ROWS);

  const visibleRows = rows.filter((row) =>
    filter === "all" ? true : row.state === filter
  );

  const toggleRowState = (id: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, state: row.state === "low" ? "ready" : "low" }
          : row
      )
    );
  };

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Filter retail sample items"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            { key: "all", label: "All items" },
            { key: "low", label: "Needs restock" },
            { key: "ready", label: "Ready to ship" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={`min-h-[44px] px-3.5 rounded-[6px] text-xs font-medium border transition-colors cursor-pointer ${
              filter === item.key
                ? "bg-accent border-bright-blue text-white"
                : "bg-navy-card border-navy-line text-navy-muted hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="space-y-2.5">
        {visibleRows.map((row) => (
          <li
            key={row.id}
            className="bg-navy-card border border-navy-line rounded-[6px] p-3.5 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-navy-subtle">
                {row.code}
              </span>
              <span className="text-sm font-medium text-white">{row.name}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-[6px] ${
                  row.state === "low"
                    ? "bg-amber text-ink"
                    : "bg-navy-chip text-white"
                }`}
              >
                {row.state === "low" ? "Needs restock" : "Ready to ship"}
              </span>

              <button
                type="button"
                onClick={() => toggleRowState(row.id)}
                className="min-h-[44px] px-3 rounded-[6px] border border-navy-line bg-navy hover:border-bright-blue text-xs font-medium text-white transition-colors cursor-pointer"
              >
                {row.state === "low" ? "Mark restocked" : "Flag low"}
              </button>
            </div>
          </li>
        ))}

        {visibleRows.length === 0 && (
          <li className="bg-navy-card border border-navy-line rounded-[6px] p-4 text-sm text-navy-muted">
            No sample items in this filter right now. Switch filters or toggle an item.
          </li>
        )}
      </ul>
    </div>
  );
}

type ClinicSlot = {
  id: string;
  day: "today" | "tomorrow";
  label: string;
  clinician: string;
  booked: boolean;
};

const INITIAL_CLINIC_SLOTS: ClinicSlot[] = [
  {
    id: "c1",
    day: "today",
    label: "[Slot A] Morning visit",
    clinician: "[Sample Doctor 1]",
    booked: false,
  },
  {
    id: "c2",
    day: "today",
    label: "[Slot B] Midday visit",
    clinician: "[Sample Doctor 2]",
    booked: true,
  },
  {
    id: "c3",
    day: "tomorrow",
    label: "[Slot C] Afternoon visit",
    clinician: "[Sample Doctor 1]",
    booked: false,
  },
];

function ClinicsMockup() {
  const [day, setDay] = useState<"today" | "tomorrow">("today");
  const [slots, setSlots] = useState<ClinicSlot[]>(INITIAL_CLINIC_SLOTS);

  const visibleSlots = slots.filter((slot) => slot.day === day);

  const toggleBooking = (id: string) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === id ? { ...slot, booked: !slot.booked } : slot
      )
    );
  };

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Choose clinic schedule day"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            { key: "today", label: "Today" },
            { key: "tomorrow", label: "Tomorrow" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={day === item.key}
            onClick={() => setDay(item.key)}
            className={`min-h-[44px] px-4 rounded-[6px] text-xs font-medium border transition-colors cursor-pointer ${
              day === item.key
                ? "bg-accent border-bright-blue text-white"
                : "bg-navy-card border-navy-line text-navy-muted hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="space-y-2.5">
        {visibleSlots.map((slot) => (
          <li
            key={slot.id}
            className="bg-navy-card border border-navy-line rounded-[6px] p-3.5 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p className="text-sm font-medium text-white">{slot.label}</p>
              <p className="text-xs text-navy-subtle">{slot.clinician}</p>
            </div>

            <button
              type="button"
              aria-pressed={slot.booked}
              onClick={() => toggleBooking(slot.id)}
              className={`min-h-[44px] px-4 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer ${
                slot.booked
                  ? "bg-amber text-ink hover:bg-amber-hover"
                  : "bg-navy border border-navy-line text-white hover:border-bright-blue"
              }`}
            >
              {slot.booked ? "Booked — tap to release" : "Book slot"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

type SchoolTask = {
  id: string;
  section: "alpha" | "beta";
  title: string;
  done: boolean;
};

const INITIAL_SCHOOL_TASKS: SchoolTask[] = [
  {
    id: "s1",
    section: "alpha",
    title: "Mark morning attendance for [Section A]",
    done: true,
  },
  {
    id: "s2",
    section: "alpha",
    title: "Publish weekly assignment sheet",
    done: false,
  },
  {
    id: "s3",
    section: "beta",
    title: "Send parent notice for [Section B]",
    done: false,
  },
];

function SchoolsMockup() {
  const [section, setSection] = useState<"alpha" | "beta">("alpha");
  const [tasks, setTasks] = useState<SchoolTask[]>(INITIAL_SCHOOL_TASKS);

  const visibleTasks = tasks.filter((task) => task.section === section);
  const doneCount = visibleTasks.filter((task) => task.done).length;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by sample class section"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { key: "alpha", label: "[Class Alpha]" },
              { key: "beta", label: "[Class Beta]" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={section === item.key}
              onClick={() => setSection(item.key)}
              className={`min-h-[44px] px-4 rounded-[6px] text-xs font-medium border transition-colors cursor-pointer ${
                section === item.key
                  ? "bg-accent border-bright-blue text-white"
                  : "bg-navy-card border-navy-line text-navy-muted hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-medium text-navy-muted">
          Completed: {doneCount} / {visibleTasks.length}
        </p>
      </div>

      <ul className="space-y-2.5">
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={task.done}
              onClick={() => toggleTask(task.id)}
              className="w-full min-h-[48px] bg-navy-card border border-navy-line hover:border-bright-blue rounded-[6px] p-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0 ${
                    task.done
                      ? "bg-amber border-amber text-ink"
                      : "bg-navy border-navy-line"
                  }`}
                >
                  {task.done && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2.5 6.2L4.8 8.5L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span
                  className={`text-sm font-medium ${
                    task.done ? "line-through text-navy-subtle" : "text-white"
                  }`}
                >
                  {task.title}
                </span>
              </span>

              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-[6px] shrink-0 ${
                  task.done
                    ? "bg-navy-chip text-white"
                    : "bg-navy text-navy-muted border border-navy-line"
                }`}
              >
                {task.done ? "Done" : "Pending"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

type DeliveryStage = "Queued" | "In transit" | "Delivered";

type DeliveryStop = {
  id: string;
  route: string;
  stage: DeliveryStage;
};

const DELIVERY_ORDER: DeliveryStage[] = ["Queued", "In transit", "Delivered"];

const INITIAL_DELIVERIES: DeliveryStop[] = [
  { id: "d1", route: "[Route A] Hub to North Zone", stage: "Queued" },
  { id: "d2", route: "[Route B] Hub to Central Zone", stage: "In transit" },
  { id: "d3", route: "[Route C] Hub to South Zone", stage: "Delivered" },
];

function LogisticsMockup() {
  const [stops, setStops] = useState<DeliveryStop[]>(INITIAL_DELIVERIES);

  const advanceStop = (id: string) => {
    setStops((prev) =>
      prev.map((stop) => {
        if (stop.id !== id) return stop;
        const idx = DELIVERY_ORDER.indexOf(stop.stage);
        const nextStage = DELIVERY_ORDER[(idx + 1) % DELIVERY_ORDER.length];
        return { ...stop, stage: nextStage };
      })
    );
  };

  return (
    <ul className="space-y-2.5">
      {stops.map((stop) => (
        <li
          key={stop.id}
          className="bg-navy-card border border-navy-line rounded-[6px] p-3.5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <p className="text-sm font-medium text-white">{stop.route}</p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {DELIVERY_ORDER.map((stageName) => {
                const activeIndex = DELIVERY_ORDER.indexOf(stop.stage);
                const stageIndex = DELIVERY_ORDER.indexOf(stageName);
                const filled = stageIndex <= activeIndex;
                return (
                  <span
                    key={stageName}
                    className={`h-1.5 w-8 rounded-full ${
                      filled ? "bg-amber" : "bg-navy-chip"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-[6px] ${
                stop.stage === "Delivered"
                  ? "bg-amber text-ink"
                  : stop.stage === "In transit"
                  ? "bg-accent text-white"
                  : "bg-navy-chip text-navy-muted"
              }`}
            >
              {stop.stage}
            </span>

            <button
              type="button"
              onClick={() => advanceStop(stop.id)}
              className="min-h-[44px] px-3 rounded-[6px] border border-navy-line bg-navy hover:border-bright-blue text-xs font-medium text-white transition-colors cursor-pointer"
            >
              Advance status
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BuildYoursSection() {
  const [activeIndustry, setActiveIndustry] = useState<IndustryId>("Retail");
  const { setSelectedIndustry, setBriefStep, reducedMotion } = useOrbitScroll();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const industries = siteContent.buildYours.industries;
  const activeConfig =
    industries.find((item) => item.id === activeIndustry) ?? industries[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = industries.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % total;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = industries[nextIndex];
      setActiveIndustry(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleBuildThis = () => {
    setSelectedIndustry(activeConfig.id);
    setBriefStep(1);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    window.setTimeout(() => {
      document.getElementById("contact-industry")?.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 450);
  };

  return (
    <section
      id="build-yours"
      className="bg-surface border-y border-border py-20 sm:py-24"
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <ScrollReveal className="max-w-[680px] mb-10">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent mb-3">
            <span
              className="inline-block w-2 h-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{siteContent.buildYours.eyebrow}</span>
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-[-0.03em] [text-wrap:balance] text-ink">
            {siteContent.buildYours.heading}
          </h2>
        </ScrollReveal>

        {/* Industry tabs */}
        <div
          role="tablist"
          aria-label="Industry product concepts"
          className="flex flex-wrap gap-2.5 mb-6"
        >
          {industries.map((industry, index) => {
            const isSelected = industry.id === activeIndustry;
            return (
              <button
                key={industry.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${industry.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${industry.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndustry(industry.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`min-h-[44px] px-5 rounded-[6px] font-display font-semibold text-sm transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-navy text-white border-navy"
                    : "bg-canvas text-ink border-border hover:border-accent"
                }`}
              >
                {industry.label}
              </button>
            );
          })}
        </div>

        {/* Active industry concept mockup */}
        <ScrollReveal delayMs={80}>
          <TiltCard maxTiltDeg={2}>
            <div
              id={`panel-${activeConfig.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeConfig.id}`}
              className="rounded-[12px] border border-border overflow-hidden bg-navy"
            >
              <div className="bg-navy-card border-b border-navy-line px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="bg-amber text-ink text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 rounded-[6px]">
                    Concept
                  </span>
                  <span className="font-display font-semibold text-sm sm:text-base text-white">
                    {activeConfig.mockupTitle}
                  </span>
                </div>
                <span className="text-xs text-navy-subtle">
                  Interactive sample — click or tap to test
                </span>
              </div>

              <div className="p-5 sm:p-7">
                {activeIndustry === "Retail" && <RetailMockup />}
                {activeIndustry === "Clinics" && <ClinicsMockup />}
                {activeIndustry === "Schools" && <SchoolsMockup />}
                {activeIndustry === "Logistics" && <LogisticsMockup />}
              </div>

              <div className="bg-canvas border-t border-border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm sm:text-base leading-[1.6] text-muted max-w-[64ch]">
                  {activeConfig.includesLine}
                </p>
                <button
                  type="button"
                  onClick={handleBuildThis}
                  className="bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] shrink-0 transition-colors cursor-pointer"
                >
                  {siteContent.buildYours.ctaLabel}
                </button>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
