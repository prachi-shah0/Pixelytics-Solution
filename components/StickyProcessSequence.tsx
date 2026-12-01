"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BorderBeamFrame, TextScramble } from "./MotionPrimitives";
import {
  CheckIcon,
  CodeIcon,
  CompassIcon,
  RocketIcon,
  ShieldIcon,
  SparklesIcon,
} from "./Icons";

type ProcessStage = {
  num: string;
  title: string;
  description: string;
  deliverable: string;
  icon: "compass" | "code" | "sparkles" | "shield" | "rocket";
  stageLabel: string;
  highlights: string[];
};

const STAGES: ProcessStage[] = [
  {
    num: "01",
    title: "Discover",
    description:
      "We discuss your business, audience, requirements, goals, and budget.",
    deliverable: "Requirements & Goals Brief",
    icon: "compass",
    stageLabel: "STAGE 01 · DISCOVERY BRIEF",
    highlights: [
      "Audience & business objectives",
      "Existing workflows & constraints",
      "Priority outcomes & budget alignment",
    ],
  },
  {
    num: "02",
    title: "Plan",
    description:
      "We define the scope, features, technology, timeline, and delivery milestones.",
    deliverable: "Architecture & Delivery Roadmap",
    icon: "code",
    stageLabel: "STAGE 02 · ARCHITECTURE PLAN",
    highlights: [
      "Information architecture & page map",
      "Right-sized tech stack & integrations",
      "Clear milestones & realistic timeline",
    ],
  },
  {
    num: "03",
    title: "Design & Develop",
    description:
      "We create the user experience and build the solution around the agreed requirements.",
    deliverable: "Responsive UI & Working Application",
    icon: "sparkles",
    stageLabel: "STAGE 03 · BUILD & ITERATE",
    highlights: [
      "Clean, responsive visual interface",
      "Maintainable TypeScript & API layers",
      "Progress check-ins at each milestone",
    ],
  },
  {
    num: "04",
    title: "Test & Launch",
    description:
      "We test key functionality, responsiveness, and user flows before deployment.",
    deliverable: "Verified Production Release",
    icon: "shield",
    stageLabel: "STAGE 04 · QA & DEPLOYMENT",
    highlights: [
      "Mobile, tablet & desktop verification",
      "Forms, validation & SEO structure checks",
      "Clean production deployment & handoff",
    ],
  },
  {
    num: "05",
    title: "Support & Improve",
    description:
      "Where agreed, we provide maintenance, troubleshooting, and future enhancements.",
    deliverable: "Ongoing Care & Iteration",
    icon: "rocket",
    stageLabel: "STAGE 05 · EVOLVE & SUPPORT",
    highlights: [
      "Scoped dependency & security updates",
      "Form, API & integration health checks",
      "Planned feature expansions over time",
    ],
  },
];

function StageIcon({ type }: { type: ProcessStage["icon"] }) {
  switch (type) {
    case "compass":
      return <CompassIcon size={20} />;
    case "code":
      return <CodeIcon size={20} />;
    case "sparkles":
      return <SparklesIcon size={20} />;
    case "shield":
      return <ShieldIcon size={20} />;
    case "rocket":
      return <RocketIcon size={20} />;
  }
}

function StageVisualFrame({ stageIndex }: { stageIndex: number }) {
  const stage = STAGES[stageIndex];

  return (
    <div className="space-y-5">
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ember-300">
          {stage.stageLabel}
        </span>
        <span className="rounded-full border border-ember/40 bg-ember/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ember-200">
          {stage.num} / 05
        </span>
      </div>

      {/* Distinct visual blueprint per stage */}
      {stageIndex === 0 && (
        <div className="rounded-2xl border border-white/10 bg-charcoal/90 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-warm">Discovery Alignment</span>
            <span className="text-ember-400">Requirement-First</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Goals", "Users", "Constraints"].map((pill) => (
              <div
                key={pill}
                className="rounded-xl border border-ember/30 bg-dark-section p-3 text-center"
              >
                <span className="mx-auto block h-2 w-2 rounded-full bg-ember" />
                <span className="mt-2 block text-[11px] font-semibold text-warm">
                  {pill}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stageIndex === 1 && (
        <div className="rounded-2xl border border-white/10 bg-charcoal/90 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-warm">Milestone Architecture</span>
            <span className="font-mono text-ember-400">Scope Locked</span>
          </div>
          {[
            { label: "UI & Information Map", width: "w-full" },
            { label: "Frontend + Backend APIs", width: "w-5/6" },
            { label: "QA & Launch Readiness", width: "w-2/3" },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-400">
                <span>{bar.label}</span>
                <span className="text-ember-300">Planned</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-neutral-800">
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-ember to-ember-300 ${bar.width}`}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {stageIndex === 2 && (
        <div className="rounded-2xl border border-white/10 bg-charcoal/90 p-4 font-mono text-[11px] space-y-1.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-neutral-400">
            <span>src/components/BuildPreview.tsx</span>
            <span className="text-ember-400">Live Iteration</span>
          </div>
          <div className="pt-1 text-neutral-300">
            <span className="text-ember-400">export</span> function{" "}
            <span className="text-warm">DigitalProduct</span>() {"{"}
          </div>
          <div className="pl-4 text-neutral-400">
            layout: <span className="text-ember-200">&quot;responsive&quot;</span>,
          </div>
          <div className="pl-4 text-neutral-400">
            codeQuality: <span className="text-ember-200">&quot;modular-typed&quot;</span>,
          </div>
          <div className="pl-4 text-neutral-400">
            reviewCycle: <span className="text-ember-200">&quot;transparent&quot;</span>
          </div>
          <div className="text-neutral-300">{"}"}</div>
        </div>
      )}

      {stageIndex === 3 && (
        <div className="rounded-2xl border border-white/10 bg-charcoal/90 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-warm">Pre-Launch Verification</span>
            <span className="rounded bg-ember/20 px-2 py-0.5 text-[10px] font-semibold text-ember-300">
              All Passed
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {[
              "360px–1920px UI",
              "Forms & API Check",
              "SEO & Sitemap",
              "Focus & Contrast",
            ].map((chk) => (
              <div
                key={chk}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-dark-section px-2.5 py-2 text-neutral-200"
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-ember text-white">
                  <CheckIcon size={10} />
                </span>
                <span className="truncate">{chk}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stageIndex === 4 && (
        <div className="rounded-2xl border border-white/10 bg-charcoal/90 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-warm">Continuous Evolution</span>
            <span className="flex items-center gap-1.5 text-ember-300">
              <span className="h-2 w-2 rounded-full bg-ember animate-pulse-soft" />
              Monitored
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            {[
              { k: "Updates", v: "Scoped" },
              { k: "Fixes", v: "Prioritized" },
              { k: "Features", v: "Expandable" },
            ].map((cell) => (
              <div
                key={cell.k}
                className="rounded-xl border border-white/10 bg-dark-section p-2.5"
              >
                <div className="text-neutral-400">{cell.k}</div>
                <div className="mt-1 font-display text-xs font-bold text-ember-300">
                  {cell.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage summary + key deliverables */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Primary Output:{" "}
          <span className="text-warm">{stage.deliverable}</span>
        </div>
        <ul className="mt-3 space-y-2">
          {stage.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm text-neutral-300"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/20 text-ember-300">
                <CheckIcon size={12} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2 pt-2">
        {STAGES.map((s, idx) => (
          <span
            key={s.num}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === stageIndex
                ? "w-10 bg-ember"
                : idx < stageIndex
                  ? "w-4 bg-ember/50"
                  : "w-4 bg-white/15"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function StickyProcessSequence() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-dark-section py-20 text-warm sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-55"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ember-300">
            <TextScramble text="OUR PROCESS · 5 STAGES" />
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-warm sm:text-4xl lg:text-[2.5rem]">
            From Idea to Implementation
          </h2>
          <p className="mt-3 text-base text-neutral-300">
            Scroll through or select any stage below to see how we move
            transparently from discovery to long-term support.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Interactive Scroll-Tracked Steps */}
          <div className="space-y-3.5 lg:col-span-6">
            {STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={active ? "step" : undefined}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                    active
                      ? "border-ember/60 bg-charcoal shadow-emberGlow"
                      : "border-white/10 bg-charcoal/45 hover:border-white/25 hover:bg-charcoal/75"
                  }`}
                >
                  {/* Animated active left indicator bar */}
                  {active && (
                    <motion.span
                      layoutId="process-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-ember"
                      aria-hidden="true"
                    />
                  )}

                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-ember text-white"
                        : "bg-white/5 text-ember-400 group-hover:bg-ember/20"
                    }`}
                  >
                    <StageIcon type={stage.icon} />
                  </span>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-lg font-bold transition-colors ${
                          active ? "text-warm" : "text-neutral-300"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <span
                        className={`font-mono text-xs font-bold ${
                          active ? "text-ember-300" : "text-neutral-500"
                        }`}
                      >
                        {stage.num}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed transition-colors ${
                        active ? "text-neutral-300" : "text-neutral-400"
                      }`}
                    >
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Pinned Brandmotion Stage with Luminous Border Beam */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <BorderBeamFrame
              radiusClass="rounded-3xl"
              durationSeconds={8}
              innerClassName="bg-dark-card p-6 sm:p-8 shadow-2xl shadow-black/50"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: -10, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StageVisualFrame stageIndex={activeIndex} />
                </motion.div>
              </AnimatePresence>
            </BorderBeamFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
