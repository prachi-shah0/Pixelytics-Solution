import React from "react";
import type { BlogCategory } from "@/lib/blogData";

export function BlogCoverVisual({
  category,
  compact = false,
}: {
  category: BlogCategory;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-40" : "h-56 sm:h-64";

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-charcoal p-6 ${heightClass}`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-ember/20 blur-2xl" />

      {category === "Website Development" && (
        <div className="relative w-full max-w-[260px] rounded-xl border border-white/15 bg-dark-section p-3 shadow-lg">
          <div className="flex items-center gap-1 border-b border-white/10 pb-2">
            <span className="h-2 w-2 rounded-full bg-neutral-600" />
            <span className="h-2 w-2 rounded-full bg-neutral-600" />
            <span className="h-2 w-2 rounded-full bg-ember" />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2.5 w-4/5 rounded bg-warm/85" />
              <div className="h-1.5 w-full rounded bg-neutral-600" />
              <div className="mt-1 h-4 w-14 rounded bg-ember" />
            </div>
            <div className="rounded-lg border border-ember/35 bg-ember/15" />
          </div>
        </div>
      )}

      {category === "AI & Automation" && (
        <div className="relative flex items-center gap-3">
          {["Docs", "RAG", "LLM", "Check"].map((node, i) => (
            <React.Fragment key={node}>
              <div
                className={`rounded-xl border px-3 py-2 text-[11px] font-semibold ${
                  i === 1 || i === 2
                    ? "border-ember/50 bg-ember/20 text-ember-200"
                    : "border-white/15 bg-dark-section text-neutral-200"
                }`}
              >
                {node}
              </div>
              {i < 3 && <span className="h-0.5 w-3 bg-ember/70" />}
            </React.Fragment>
          ))}
        </div>
      )}

      {category === "Data Analytics" && (
        <div className="relative w-full max-w-[260px] rounded-xl border border-white/15 bg-dark-section p-3.5 shadow-lg">
          <svg viewBox="0 0 220 70" className="h-16 w-full" fill="none">
            <rect
              x="8"
              y="38"
              width="18"
              height="24"
              rx="3"
              fill="#E8590C"
              fillOpacity="0.35"
            />
            <rect
              x="38"
              y="26"
              width="18"
              height="36"
              rx="3"
              fill="#E8590C"
              fillOpacity="0.65"
            />
            <rect x="68" y="18" width="18" height="44" rx="3" fill="#E8590C" />
            <path
              d="M104 54 L132 38 L160 42 L188 20 L214 14"
              stroke="#FDBA74"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="214" cy="14" r="3.5" fill="#E8590C" />
          </svg>
        </div>
      )}

      {category === "Web Applications & APIs" && (
        <div className="relative flex items-center gap-4">
          <div className="rounded-xl border border-white/15 bg-dark-section px-3.5 py-2.5 text-[11px] font-semibold text-warm">
            App UI
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="rounded-full border border-ember/45 bg-ember/20 px-2.5 py-0.5 font-mono text-[10px] text-ember-200">
              REST API
            </span>
            <span className="h-0.5 w-14 bg-ember/75" />
          </div>
          <div className="rounded-xl border border-white/15 bg-dark-section px-3.5 py-2.5 text-[11px] font-semibold text-warm">
            Database
          </div>
        </div>
      )}
    </div>
  );
}
