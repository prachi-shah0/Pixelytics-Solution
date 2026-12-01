import React from "react";
import type { PortfolioDemo } from "@/lib/portfolioData";

export function PortfolioMockup({
  type,
}: {
  type: PortfolioDemo["mockupType"];
}) {
  if (type === "website") {
    return (
      <div className="overflow-hidden rounded-xl border border-white/10 bg-charcoal p-4 text-left">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-600" />
            <span className="h-2 w-2 rounded-full bg-neutral-600" />
            <span className="h-2 w-2 rounded-full bg-ember" />
          </div>
          <span className="font-mono text-[10px] text-neutral-400">
            responsive-site-demo
          </span>
        </div>
        <div className="mt-3.5 grid grid-cols-12 gap-3">
          <div className="col-span-7 space-y-2">
            <span className="inline-block rounded bg-ember/20 px-2 py-0.5 text-[9px] font-semibold text-ember-300">
              Service Showcase
            </span>
            <div className="h-3 w-11/12 rounded bg-warm/90" />
            <div className="h-3 w-3/4 rounded bg-warm/70" />
            <div className="h-2 w-full rounded bg-neutral-600" />
            <div className="flex gap-1.5 pt-1">
              <span className="h-5 w-16 rounded bg-ember" />
              <span className="h-5 w-14 rounded border border-white/15" />
            </div>
          </div>
          <div className="col-span-5 space-y-1.5 rounded-lg border border-ember/30 bg-dark-section p-2.5">
            <div className="text-[9px] font-semibold text-ember-300">
              Quick Enquiry
            </div>
            <div className="h-4 rounded border border-white/10 bg-charcoal" />
            <div className="h-4 rounded border border-white/10 bg-charcoal" />
            <div className="h-4 w-2/3 rounded bg-ember" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Services", "SEO Meta", "Mobile Ready"].map((t) => (
            <div
              key={t}
              className="rounded-lg border border-white/10 bg-dark-section px-2 py-1.5 text-center text-[9px] text-neutral-300"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className="overflow-hidden rounded-xl border border-white/10 bg-charcoal p-4 text-left">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="text-[10px] font-semibold text-warm">
            Operations Workspace
          </span>
          <span className="rounded bg-ember/20 px-2 py-0.5 text-[9px] font-medium text-ember-300">
            Role-Based Access
          </span>
        </div>
        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-3 space-y-1.5 rounded-lg bg-dark-section p-2">
            <div className="h-2 w-full rounded bg-ember/80" />
            <div className="h-2 w-4/5 rounded bg-neutral-700" />
            <div className="h-2 w-5/6 rounded bg-neutral-700" />
            <div className="h-2 w-3/4 rounded bg-neutral-700" />
          </div>
          <div className="col-span-9 space-y-2">
            <div className="flex gap-2">
              <div className="flex-1 rounded-md border border-white/10 bg-dark-section px-2 py-1 text-[9px] text-neutral-400">
                Search records...
              </div>
              <div className="rounded-md bg-ember/20 px-2 py-1 text-[9px] text-ember-300">
                Filter
              </div>
            </div>
            <div className="divide-y divide-white/5 rounded-lg border border-white/10 bg-dark-section text-[9px]">
              {[
                ["#201", "Order Tracking Record", "Open"],
                ["#202", "Vendor Approval Item", "Reviewed"],
                ["#203", "Monthly Ops Summary", "Exported"],
              ].map(([id, name, state]) => (
                <div
                  key={id}
                  className="flex items-center justify-between px-2.5 py-1.5"
                >
                  <span className="font-mono text-ember-400">{id}</span>
                  <span className="mx-2 flex-1 truncate text-neutral-300">
                    {name}
                  </span>
                  <span className="rounded bg-ember/20 px-1.5 py-0.5 text-[8px] text-ember-300">
                    {state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "ai-assistant") {
    return (
      <div className="overflow-hidden rounded-xl border border-white/10 bg-charcoal p-4 text-left">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="text-[10px] font-semibold text-warm">
            RAG Knowledge Assistant
          </span>
          <span className="rounded bg-ember/20 px-2 py-0.5 text-[9px] font-medium text-ember-300">
            Source Citations
          </span>
        </div>
        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-4 space-y-1.5 rounded-lg border border-white/10 bg-dark-section p-2">
            <div className="text-[9px] font-semibold text-ember-400">
              Indexed Docs
            </div>
            {["Handbook.pdf", "SOP_Guide.md", "FAQ_Sheet.pdf"].map((doc) => (
              <div
                key={doc}
                className="truncate rounded bg-charcoal px-1.5 py-1 text-[8px] text-neutral-300"
              >
                {doc}
              </div>
            ))}
          </div>
          <div className="col-span-8 space-y-2 rounded-lg border border-white/10 bg-dark-section p-2.5">
            <div className="rounded bg-ember/20 px-2 py-1 text-[9px] text-ember-200">
              Q: What is the standard onboarding checklist?
            </div>
            <div className="text-[9px] leading-relaxed text-neutral-300">
              Retrieved 3 steps from{" "}
              <span className="text-ember-300">SOP_Guide.md</span> with verified
              section references.
            </div>
            <div className="flex gap-1.5">
              <span className="rounded border border-ember/35 px-1.5 py-0.5 text-[8px] text-ember-400">
                [Citation 1]
              </span>
              <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8px] text-neutral-400">
                Eval Checked
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-charcoal p-4 text-left">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="text-[10px] font-semibold text-warm">
          Analytics KPI Dashboard
        </span>
        <span className="rounded bg-ember/20 px-2 py-0.5 text-[9px] font-medium text-ember-300">
          Sample Data
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Trend Index", "Active Views", "Clean Ratio"].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-white/10 bg-dark-section p-2"
          >
            <div className="text-[8px] text-neutral-400">{label}</div>
            <div className="mt-1 h-1.5 w-3/4 rounded-full bg-ember" />
          </div>
        ))}
      </div>
      <div className="mt-2.5 rounded-lg border border-white/10 bg-dark-section p-2.5">
        <svg
          viewBox="0 0 240 60"
          className="h-14 w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 50 L44 38 L84 42 L124 24 L164 29 L204 14 L236 10"
            stroke="#E8590C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 54 L44 48 L84 46 L124 38 L164 35 L204 28 L236 22"
            stroke="#FDBA74"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
      </div>
    </div>
  );
}
