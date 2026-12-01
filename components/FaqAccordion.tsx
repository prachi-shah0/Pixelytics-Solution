"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FaqItem } from "@/lib/faqData";
import { ChevronDownIcon } from "./Icons";

type FaqAccordionProps = {
  items: FaqItem[];
  dark?: boolean;
};

export default function FaqAccordion({ items, dark = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              dark
                ? isOpen
                  ? "border-ember/55 bg-dark-card"
                  : "border-white/10 bg-dark-section hover:border-white/20"
                : isOpen
                  ? "border-ember/55 bg-white shadow-soft"
                  : "border-border-warm bg-white hover:border-neutral-300"
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span
                  className={`font-display text-base font-semibold sm:text-[1.0625rem] ${
                    dark ? "text-warm" : "text-charcoal"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                    isOpen
                      ? "rotate-180 bg-ember text-white"
                      : dark
                        ? "bg-white/5 text-ember-400"
                        : "bg-warm-secondary text-charcoal"
                  }`}
                >
                  <ChevronDownIcon size={16} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`border-t px-5 pb-5 pt-4 text-sm leading-relaxed sm:px-6 sm:text-[0.95rem] ${
                      dark
                        ? "border-white/10 text-neutral-300"
                        : "border-border-warm text-neutral-grey"
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
