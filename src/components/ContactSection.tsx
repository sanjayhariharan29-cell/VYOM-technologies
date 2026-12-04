"use client";

import React, { useState, type FormEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { siteContent } from "@/data/content";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useOrbitScroll, type BriefStep } from "./OrbitScrollProvider";
import { ScrollReveal } from "./ScrollReveal";
import { ChatBubbleIcon } from "./WhatsAppButton";

type SubmittedSummary = {
  name: string;
  projectType: string;
  timeline: string;
  features: string[];
};

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string; summary: SubmittedSummary }
  | { state: "error"; message: string };

const STEP_META: Array<{ step: BriefStep; label: string; prompt: string }> = [
  { step: 1, label: "Scope", prompt: "What are we building?" },
  { step: 2, label: "Timeline", prompt: "When do you want to launch?" },
  { step: 3, label: "Details", prompt: "Where should we reply?" },
];

export function ContactSection() {
  const {
    selectedIndustry,
    setSelectedIndustry,
    briefStep,
    setBriefStep,
  } = useOrbitScroll();

  const [features, setFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [stepHint, setStepHint] = useState<string | null>(null);
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const whatsappUrl = getWhatsAppUrl();

  const toggleFeature = (feature: string) => {
    setFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((item) => item !== feature)
        : [...prev, feature]
    );
  };

  const goToStep = (next: BriefStep) => {
    setStepHint(null);
    setBriefStep(next);
  };

  const handleNextFromStep1 = () => {
    if (!selectedIndustry) {
      setStepHint("Please pick what you want to build to continue.");
      document.getElementById("contact-industry")?.focus();
      return;
    }
    goToStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!timeline) {
      setStepHint("Please choose a target timeline to continue.");
      return;
    }
    goToStep(3);
  };

  async function submitBrief() {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail) {
      setStatus({
        state: "error",
        message: "Please enter your name and email address.",
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setStatus({
        state: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType: selectedIndustry || "General inquiry",
          industry: selectedIndustry || undefined,
          features,
          timeline: timeline || "Not specified",
          message: trimmedMessage,
          website,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        message?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          state: "error",
          message: payload?.error ?? siteContent.contact.form.errorMessage,
        });
        return;
      }

      setStatus({
        state: "success",
        message: payload?.message ?? siteContent.contact.form.successMessage,
        summary: {
          name: trimmedName,
          projectType: selectedIndustry || "Custom project",
          timeline: timeline || "Flexible",
          features,
        },
      });
    } catch {
      setStatus({
        state: "error",
        message: siteContent.contact.form.errorMessage,
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitBrief();
  }

  const handleResetBrief = () => {
    setSelectedIndustry("");
    setFeatures([]);
    setTimeline("");
    setMessage("");
    setName("");
    setEmail("");
    setWebsite("");
    setStepHint(null);
    setBriefStep(1);
    setStatus({ state: "idle" });
  };

  const activeMeta = STEP_META[briefStep - 1];
  const progressPercent = (briefStep / 3) * 100;

  return (
    <section id="contact" className="bg-navy text-white py-20 sm:py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-14 items-start">
          <ScrollReveal>
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-muted mb-3">
              <span
                className="inline-block w-2 h-2 rounded-full bg-amber"
                aria-hidden="true"
              />
              <span>{siteContent.contact.eyebrow}</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[1.05] tracking-[-0.03em] [text-wrap:balance] text-white mb-5">
              {siteContent.contact.heading}
            </h2>
            <p className="text-base sm:text-lg leading-[1.65] text-navy-muted max-w-[46ch] mb-10">
              {siteContent.contact.description}
            </p>

            <dl className="space-y-5 border-t border-navy-line pt-8">
              {siteContent.contact.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-navy-subtle w-24 shrink-0">
                    {detail.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-white">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Vyom on WhatsApp"
                className="border border-navy-line hover:border-bright-blue hover:bg-navy-card text-white font-semibold text-sm px-5 min-h-[48px] inline-flex items-center gap-2.5 rounded-[6px] transition-colors"
              >
                <ChatBubbleIcon className="w-5 h-5 text-amber shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80} className="bg-navy-card border border-navy-line rounded-[12px] p-6 sm:p-8">
            {status.state === "success" ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-amber text-ink inline-flex items-center justify-center shrink-0"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4.5 10.5L8.2 14.2L15.5 6.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber">
                      Brief received
                    </p>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      Thanks, {status.summary.name}.
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-[1.6] text-navy-muted">
                  {status.message}
                </p>

                <dl className="bg-navy border border-navy-line rounded-[6px] p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy-subtle">Project type</dt>
                    <dd className="font-medium text-white text-right">
                      {status.summary.projectType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy-subtle">Timeline</dt>
                    <dd className="font-medium text-white text-right">
                      {status.summary.timeline}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy-subtle">Features</dt>
                    <dd className="font-medium text-white text-right">
                      {status.summary.features.length > 0
                        ? status.summary.features.join(", ")
                        : "To be scoped together"}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleResetBrief}
                  className="min-h-[44px] px-5 rounded-[6px] border border-navy-line hover:border-bright-blue text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Start another brief
                </button>
              </div>
            ) : (
              <MotionConfig reducedMotion="user">
                <div>
                  {/* Progress bar and step header */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber">
                        Step {briefStep} of 3 — {activeMeta.label}
                      </p>
                      <div className="flex items-center gap-1.5">
                        {STEP_META.map((item) => {
                          const canJump = item.step <= briefStep;
                          return (
                            <button
                              key={item.step}
                              type="button"
                              disabled={!canJump}
                              onClick={() => canJump && goToStep(item.step)}
                              aria-label={`Step ${item.step}: ${item.label}`}
                              aria-current={
                                briefStep === item.step ? "step" : undefined
                              }
                              className={`min-h-[32px] px-2.5 rounded-[6px] text-xs font-semibold transition-colors ${
                                briefStep === item.step
                                  ? "bg-accent text-white"
                                  : canJump
                                  ? "bg-navy text-navy-muted hover:text-white cursor-pointer"
                                  : "bg-navy/50 text-navy-subtle/60 cursor-not-allowed"
                              }`}
                            >
                              {item.step}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full rounded-full bg-navy overflow-hidden"
                    >
                      <div
                        className="h-full bg-amber transition-[width] duration-200"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <h3 className="font-display font-semibold text-xl sm:text-2xl text-white mt-4">
                      {activeMeta.prompt}
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Hidden honeypot field for basic spam filtering */}
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                      {briefStep === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="space-y-5"
                        >
                          <div>
                            <label
                              htmlFor="contact-industry"
                              className="block text-sm font-medium text-navy-muted mb-2"
                            >
                              {siteContent.contact.form.industryLabel}
                            </label>
                            <select
                              id="contact-industry"
                              name="industry"
                              value={selectedIndustry}
                              onChange={(e) => {
                                setSelectedIndustry(e.target.value);
                                setStepHint(null);
                              }}
                              className="w-full min-h-[46px] px-4 rounded-[6px] bg-navy border border-navy-line text-white text-sm sm:text-base focus:border-bright-blue"
                            >
                              <option value="">
                                {siteContent.contact.form.industryPlaceholder}
                              </option>
                              {siteContent.contact.form.industryOptions.map(
                                (option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                )
                              )}
                            </select>
                          </div>

                          <div>
                            <p className="block text-sm font-medium text-navy-muted mb-2.5">
                              {siteContent.contact.form.featuresLabel}
                            </p>
                            <div
                              role="group"
                              aria-label={siteContent.contact.form.featuresLabel}
                              className="flex flex-wrap gap-2"
                            >
                              {siteContent.contact.form.featureOptions.map(
                                (feature) => {
                                  const selected = features.includes(feature);
                                  return (
                                    <button
                                      key={feature}
                                      type="button"
                                      aria-pressed={selected}
                                      onClick={() => toggleFeature(feature)}
                                      className={`min-h-[44px] px-3.5 rounded-[6px] border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                        selected
                                          ? "bg-accent border-bright-blue text-white"
                                          : "bg-navy border-navy-line text-navy-muted hover:text-white hover:border-bright-blue"
                                      }`}
                                    >
                                      {feature}
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>

                          {stepHint && (
                            <p
                              role="alert"
                              className="text-sm text-amber bg-navy border border-amber rounded-[6px] px-3.5 py-2.5"
                            >
                              {stepHint}
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={handleNextFromStep1}
                            className="w-full bg-amber hover:bg-amber-hover text-ink font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] transition-colors cursor-pointer"
                          >
                            Continue to timeline
                          </button>
                        </motion.div>
                      )}

                      {briefStep === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="space-y-5"
                        >
                          <div>
                            <p className="block text-sm font-medium text-navy-muted mb-2.5">
                              {siteContent.contact.form.timelineLabel}
                            </p>
                            <div
                              role="radiogroup"
                              aria-label={siteContent.contact.form.timelineLabel}
                              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                            >
                              {siteContent.contact.form.timelineOptions.map(
                                (option) => {
                                  const selected = timeline === option;
                                  return (
                                    <button
                                      key={option}
                                      type="button"
                                      role="radio"
                                      aria-checked={selected}
                                      onClick={() => {
                                        setTimeline(option);
                                        setStepHint(null);
                                      }}
                                      className={`min-h-[48px] px-4 rounded-[6px] border text-sm font-semibold transition-colors cursor-pointer ${
                                        selected
                                          ? "bg-amber border-amber text-ink"
                                          : "bg-navy border-navy-line text-white hover:border-bright-blue"
                                      }`}
                                    >
                                      {option}
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-message"
                              className="block text-sm font-medium text-navy-muted mb-2"
                            >
                              {siteContent.contact.form.messageLabel}
                            </label>
                            <textarea
                              id="contact-message"
                              name="message"
                              rows={3}
                              maxLength={2000}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder={
                                siteContent.contact.form.messagePlaceholder
                              }
                              className="w-full p-4 rounded-[6px] bg-navy border border-navy-line text-white placeholder:text-navy-subtle/75 text-sm sm:text-base focus:border-bright-blue resize-y min-h-[100px]"
                            />
                          </div>

                          {stepHint && (
                            <p
                              role="alert"
                              className="text-sm text-amber bg-navy border border-amber rounded-[6px] px-3.5 py-2.5"
                            >
                              {stepHint}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => goToStep(1)}
                              className="min-h-[48px] px-5 rounded-[6px] border border-navy-line hover:border-bright-blue text-sm font-semibold text-white transition-colors cursor-pointer"
                            >
                              Back
                            </button>
                            <button
                              type="button"
                              onClick={handleNextFromStep2}
                              className="flex-1 bg-amber hover:bg-amber-hover text-ink font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] transition-colors cursor-pointer"
                            >
                              Continue to your details
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {briefStep === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="space-y-5"
                        >
                          <div className="rounded-[6px] bg-navy border border-navy-line px-4 py-3 text-xs sm:text-sm text-navy-muted flex flex-wrap items-center gap-x-4 gap-y-1">
                            <span>
                              Build:{" "}
                              <strong className="text-white">
                                {selectedIndustry || "Custom project"}
                              </strong>
                            </span>
                            <span>
                              Timeline:{" "}
                              <strong className="text-white">
                                {timeline || "Flexible"}
                              </strong>
                            </span>
                            <span>
                              Features:{" "}
                              <strong className="text-white">
                                {features.length} selected
                              </strong>
                            </span>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block text-sm font-medium text-navy-muted mb-2"
                            >
                              {siteContent.contact.form.nameLabel}
                            </label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              required
                              maxLength={120}
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={
                                siteContent.contact.form.namePlaceholder
                              }
                              className="w-full min-h-[46px] px-4 rounded-[6px] bg-navy border border-navy-line text-white placeholder:text-navy-subtle/75 text-sm sm:text-base focus:border-bright-blue"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-sm font-medium text-navy-muted mb-2"
                            >
                              {siteContent.contact.form.emailLabel}
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              required
                              maxLength={254}
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder={
                                siteContent.contact.form.emailPlaceholder
                              }
                              className="w-full min-h-[46px] px-4 rounded-[6px] bg-navy border border-navy-line text-white placeholder:text-navy-subtle/75 text-sm sm:text-base focus:border-bright-blue"
                            />
                          </div>

                          <div
                            role="status"
                            aria-live="polite"
                            className="text-sm"
                          >
                            {status.state === "error" && (
                              <div className="rounded-[6px] border border-amber bg-navy px-4 py-3 text-amber space-y-3">
                                <p>{status.message}</p>
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => void submitBrief()}
                                    className="min-h-[44px] px-4 rounded-[6px] bg-amber hover:bg-amber-hover text-ink text-xs font-semibold transition-colors cursor-pointer"
                                  >
                                    Retry sending
                                  </button>
                                  <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[44px] px-4 rounded-[6px] border border-navy-line hover:border-bright-blue text-white text-xs font-semibold inline-flex items-center transition-colors"
                                  >
                                    Use WhatsApp instead
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => goToStep(2)}
                              className="min-h-[48px] px-5 rounded-[6px] border border-navy-line hover:border-bright-blue text-sm font-semibold text-white transition-colors cursor-pointer"
                            >
                              Back
                            </button>
                            <button
                              type="submit"
                              disabled={status.state === "submitting"}
                              className="flex-1 bg-amber hover:bg-amber-hover disabled:opacity-70 text-ink font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] transition-colors cursor-pointer disabled:cursor-not-allowed"
                            >
                              {status.state === "submitting"
                                ? siteContent.contact.form.submittingLabel
                                : siteContent.contact.form.submitLabel}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </div>
              </MotionConfig>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
