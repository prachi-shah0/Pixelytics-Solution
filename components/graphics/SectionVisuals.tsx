import React from "react";
import type { ServiceSlug } from "@/lib/servicesData";

export function WhyChooseUsGraphic() {
  return (
    <div
      className="relative mx-auto w-full max-w-[520px] select-none"
      role="img"
      aria-label="Abstract architecture diagram illustrating Pixelytics Solutions structured delivery approach"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal p-6 shadow-card sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-dots-dark opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-ember/20 blur-3xl"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 180 180"
          fill="none"
          className="animate-orbit-slow pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 opacity-45"
          aria-hidden="true"
        >
          <circle cx="90" cy="90" r="76" stroke="#E8590C" strokeOpacity="0.45" strokeDasharray="6 10" />
          <circle cx="90" cy="90" r="52" stroke="#FDBA74" strokeOpacity="0.28" strokeDasharray="3 6" />
          <circle cx="90" cy="14" r="3.5" fill="#FDBA74" />
        </svg>

        <div className="relative space-y-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ember-300">
              Engineering Blueprint
            </span>
            <span className="font-mono text-[11px] text-neutral-400">
              Goal → Build → Evolve
            </span>
          </div>

          <div className="space-y-3">
            {[
              {
                num: "01",
                title: "Business Requirements First",
                detail:
                  "Aligning scope, users, and constraints before writing code",
              },
              {
                num: "02",
                title: "Clean, Maintainable Architecture",
                detail:
                  "Modular UI, typed APIs, responsive layouts, security-aware setup",
              },
              {
                num: "03",
                title: "Transparent Milestones",
                detail:
                  "Defined deliverables and clear check-ins throughout execution",
              },
              {
                num: "04",
                title: "Built for Future Growth",
                detail:
                  "Structured to accommodate new pages, features, and integrations",
              },
            ].map((layer, index) => (
              <div
                key={layer.num}
                className="relative flex items-start gap-4 rounded-2xl border border-white/10 bg-dark-section/95 p-4 transition-colors hover:border-ember/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/15 font-mono text-xs font-bold text-ember-300 ring-1 ring-ember/40">
                  {layer.num}
                </div>
                <div>
                  <div className="font-display text-sm font-semibold text-warm">
                    {layer.title}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-neutral-400">
                    {layer.detail}
                  </div>
                </div>
                {index < 3 && (
                  <span
                    className="absolute -bottom-3.5 left-8 h-3.5 w-px bg-ember/50"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutArchitectureGraphic() {
  return (
    <div
      className="relative mx-auto w-full max-w-[540px] select-none"
      role="img"
      aria-label="Abstract technology graphic with connected code blocks, geometric nodes, and deep orange accents"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-dark-section p-6 shadow-2xl shadow-black/50 sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-ember/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative space-y-5">
          <div className="rounded-2xl border border-white/10 bg-charcoal/95 p-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px] text-neutral-400">
              <span>pixelytics.architecture.ts</span>
              <span className="text-ember-400">TypeScript · Modular</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px] leading-relaxed">
              <div>
                <span className="text-ember-400">const</span>{" "}
                <span className="text-warm">solution</span>{" "}
                <span className="text-neutral-400">=</span>{" "}
                <span className="text-ember-300">{"{"}</span>
              </div>
              <div className="pl-4 text-neutral-300">
                focus:{" "}
                <span className="text-ember-200">
                  &quot;Practical Business Value&quot;
                </span>
                ,
              </div>
              <div className="pl-4 text-neutral-300">
                pillars: [<span className="text-ember-200">&quot;Web&quot;</span>
                , <span className="text-ember-200">&quot;Apps&quot;</span>,{" "}
                <span className="text-ember-200">&quot;AI&quot;</span>,{" "}
                <span className="text-ember-200">&quot;Analytics&quot;</span>],
              </div>
              <div className="pl-4 text-neutral-300">
                location:{" "}
                <span className="text-ember-200">
                  &quot;Ahmedabad, India · Global Remote&quot;
                </span>
                ,
              </div>
              <div className="text-ember-300">{"};"}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { title: "Web Engineering", tag: "Responsive & SEO" },
              { title: "Custom Applications", tag: "Workflow Systems" },
              { title: "Responsible AI", tag: "Grounded & Audited" },
              { title: "Data Analytics", tag: "Clear KPIs" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-charcoal/85 p-3.5 transition-colors hover:border-ember/45"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-ember" />
                <div className="mt-2 font-display text-sm font-semibold text-warm">
                  {item.title}
                </div>
                <div className="mt-0.5 text-xs text-neutral-400">
                  {item.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceSecondaryVisual({ slug }: { slug: ServiceSlug }) {
  const configs: Record<
    ServiceSlug,
    { badge: string; title: string; items: { k: string; v: string }[] }
  > = {
    "website-development": {
      badge: "Quality Checklist",
      title: "Built Around Conversion & Clarity",
      items: [
        { k: "Viewport Coverage", v: "360px Mobile → 1920px Wide" },
        { k: "SEO Foundations", v: "Semantic HTML, Meta, Sitemap" },
        { k: "Accessibility", v: "Keyboard Focus & Contrast" },
        { k: "Enquiry Flow", v: "Validated Contact & CTAs" },
      ],
    },
    "web-app-development": {
      badge: "System Architecture",
      title: "Structured Full-Stack Layers",
      items: [
        { k: "Interface Layer", v: "React · TypeScript · Tailwind" },
        { k: "API & Logic", v: "Node.js / FastAPI · Validation" },
        { k: "Data Storage", v: "PostgreSQL · Relational Schema" },
        { k: "Access Model", v: "Auth & Role-Based Controls" },
      ],
    },
    "ai-solutions": {
      badge: "Responsible AI Guardrails",
      title: "Designed for Accuracy & Control",
      items: [
        { k: "Knowledge Scope", v: "Approved Sources Only" },
        { k: "Evaluation", v: "Representative Test Cases" },
        { k: "Validation", v: "Structured Outputs & Fallbacks" },
        { k: "Oversight", v: "Human Approval on Key Actions" },
      ],
    },
    "data-analytics": {
      badge: "Analytics Pipeline",
      title: "From Raw Records to Clear Metrics",
      items: [
        { k: "Stage 01 · Audit", v: "Review Data Structure & Gaps" },
        { k: "Stage 02 · Clean", v: "Standardize Formats & Deduplicate" },
        { k: "Stage 03 · Model", v: "Define & Validate KPIs" },
        { k: "Stage 04 · Visual", v: "Interactive Filters & Dashboards" },
      ],
    },
    "api-integration-maintenance": {
      badge: "Reliability Standards",
      title: "Safe Integrations & Ongoing Care",
      items: [
        { k: "Credentials", v: "Server-Side Env Variables Only" },
        { k: "Resilience", v: "Validation & Error Handling" },
        { k: "Maintenance", v: "Dependency & Form Health Checks" },
        { k: "Support Model", v: "Scoped & Prioritized by Impact" },
      ],
    },
  };

  const cfg = configs[slug];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal p-6 shadow-card sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 bg-dots-dark opacity-60"
        aria-hidden="true"
      />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ember-300">
          {cfg.badge}
        </span>
        <h3 className="mt-4 font-display text-xl font-bold text-warm">
          {cfg.title}
        </h3>
        <div className="mt-5 space-y-3">
          {cfg.items.map((row) => (
            <div
              key={row.k}
              className="flex flex-col justify-between gap-1 rounded-xl border border-white/10 bg-dark-section/95 px-4 py-3 sm:flex-row sm:items-center"
            >
              <span className="text-xs font-semibold text-ember-400">
                {row.k}
              </span>
              <span className="text-xs text-neutral-300">{row.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
