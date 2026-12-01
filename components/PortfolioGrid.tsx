"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioDemos, type PortfolioCategory } from "@/lib/portfolioData";
import { PortfolioMockup } from "./graphics/PortfolioMockups";
import { ArrowRightIcon, CheckIcon } from "./Icons";

const CATEGORIES: ("All" | PortfolioCategory)[] = [
  "All",
  "Website Development",
  "Custom Web Applications",
  "AI Solutions",
  "Data Analytics",
];

export default function PortfolioGrid() {
  const [selected, setSelected] = useState<"All" | PortfolioCategory>("All");

  const filtered =
    selected === "All"
      ? portfolioDemos
      : portfolioDemos.filter((item) => item.category === selected);

  return (
    <div>
      {/* Morphing Shared-Layout Category Tabs */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter demonstration projects by category"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "text-white"
                  : "border border-border-warm bg-white text-neutral-grey hover:border-ember/50 hover:text-charcoal"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="portfolio-tab-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-charcoal ring-1 ring-ember/60"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Alternating Showcase Rows */}
      <div className="mt-10 space-y-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((demo, index) => {
            const reverseOnDesktop = index % 2 === 1;
            return (
              <motion.article
                layout
                key={demo.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="overflow-hidden rounded-3xl border border-border-warm bg-white shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="grid items-center lg:grid-cols-12">
                  {/* Preview Panel */}
                  <div
                    className={`bg-dark-section p-6 sm:p-8 lg:col-span-6 lg:flex lg:h-full lg:flex-col lg:justify-center ${
                      reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-ember/45 bg-ember/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ember-300">
                        {demo.badge}
                      </span>
                      <span className="text-xs font-medium text-neutral-400">
                        {demo.category}
                      </span>
                    </div>
                    <PortfolioMockup type={demo.mockupType} />
                  </div>

                  {/* Details Panel */}
                  <div
                    className={`p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                      reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ember-700">
                      <span>{demo.category}</span>
                      <span aria-hidden="true" className="text-neutral-300">
                        ·
                      </span>
                      <span className="text-neutral-grey">{demo.badge}</span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                      {demo.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-grey sm:text-base">
                      <strong className="font-semibold text-charcoal">
                        Objective:{" "}
                      </strong>
                      {demo.objective}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {demo.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-charcoal"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/15 text-ember-700">
                            <CheckIcon size={12} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {demo.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-border-warm bg-warm-secondary px-2.5 py-1 text-xs font-medium text-charcoal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-warm pt-6">
                      <Link
                        href={`/portfolio/${demo.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-warm transition-colors hover:bg-ember hover:text-white"
                      >
                        <span>View Architecture Breakdown</span>
                        <ArrowRightIcon size={15} />
                      </Link>
                      <Link
                        href={demo.relatedServiceHref}
                        className="text-sm font-semibold text-ember-700 transition-colors hover:text-ember"
                      >
                        {demo.relatedServiceLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
