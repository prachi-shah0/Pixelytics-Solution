"use client";

import React from "react";
import type { ServiceSlug } from "@/lib/servicesData";
import {
  AnimatedSparkPath,
  InteractiveTiltShowcase,
} from "../MotionPrimitives";

export function WebsiteDevVisual() {
  return (
    <InteractiveTiltShowcase parallaxOffset={14}>
      <div
        className="relative mx-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="Responsive website displayed across desktop monitor, tablet, and smartphone"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-ember/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-section shadow-2xl shadow-charcoal/40">
          <div className="flex items-center justify-between border-b border-white/10 bg-charcoal px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ember" />
            </div>
            <span className="rounded bg-dark-section px-3 py-0.5 text-[10px] text-neutral-400">
              Desktop · 1440px
            </span>
            <span className="text-[10px] font-medium text-ember-300">
              Responsive
            </span>
          </div>

          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-ember" />
                <span className="h-2.5 w-20 rounded bg-warm/85" />
              </div>
              <div className="hidden items-center gap-3 sm:flex">
                <span className="h-2 w-10 rounded bg-neutral-600" />
                <span className="h-2 w-12 rounded bg-neutral-600" />
                <span className="h-2 w-10 rounded bg-neutral-600" />
                <span className="h-5 w-16 rounded-md bg-ember" />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 rounded-xl border border-white/10 bg-charcoal/80 p-4">
              <div className="col-span-7 space-y-2">
                <span className="inline-block rounded bg-ember/20 px-2 py-0.5 text-[9px] font-semibold text-ember-300">
                  SEO-Ready Structure
                </span>
                <div className="h-3.5 w-11/12 rounded bg-warm/90" />
                <div className="h-3.5 w-3/4 rounded bg-warm/70" />
                <div className="h-2 w-full rounded bg-neutral-600" />
                <div className="flex gap-2 pt-1.5">
                  <span className="h-5 w-20 rounded-md bg-ember" />
                  <span className="h-5 w-16 rounded-md border border-white/15 bg-white/5" />
                </div>
              </div>
              <div className="col-span-5 flex flex-col justify-center rounded-lg border border-ember/30 bg-gradient-to-br from-ember/20 to-dark-section p-3">
                <div className="h-2 w-10 rounded bg-ember-300/80" />
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="h-8 rounded border border-white/10 bg-charcoal/80" />
                  <div className="h-8 rounded border border-ember/35 bg-charcoal/80" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {["Fast Loads", "Clean UX", "Enquiry Forms"].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-charcoal/70 p-2.5"
                >
                  <span className="block h-1.5 w-6 rounded bg-ember" />
                  <span className="mt-2 block text-[10px] font-medium text-neutral-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-3 sm:-mt-8 sm:px-3">
          <div className="relative col-span-7 rounded-2xl border border-ember/35 bg-charcoal p-3 shadow-xl shadow-charcoal/50">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[9px] font-semibold text-ember-300">
                Tablet · 768px
              </span>
              <span className="h-1.5 w-6 rounded-full bg-neutral-600" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <div className="h-2.5 w-5/6 rounded bg-warm/85" />
                <div className="h-1.5 w-full rounded bg-neutral-600" />
                <div className="mt-1 h-4 w-14 rounded bg-ember" />
              </div>
              <div className="rounded-lg border border-white/10 bg-dark-section p-2">
                <div className="h-2 w-10 rounded bg-ember/70" />
                <div className="mt-1.5 h-6 rounded bg-charcoal" />
              </div>
            </div>
          </div>

          <div className="relative col-span-5 rounded-2xl border border-white/15 bg-dark-card p-3 shadow-xl shadow-charcoal/50">
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-neutral-600" />
            <div className="text-[9px] font-semibold text-ember-400">
              Mobile · 390px
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-warm/85" />
              <div className="h-1.5 w-full rounded bg-neutral-600" />
              <div className="mt-1.5 h-4 w-full rounded bg-ember" />
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}

export function WebAppVisual() {
  return (
    <InteractiveTiltShowcase parallaxOffset={14}>
      <div
        className="relative mx-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="Custom web application dashboard with sidebar navigation, tables, role controls, and charts"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-ember/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-section shadow-2xl shadow-charcoal/40">
          <div className="flex items-center justify-between border-b border-white/10 bg-charcoal px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-ember" />
              <span className="text-[11px] font-semibold text-warm">
                Operations Portal
              </span>
            </div>
            <span className="rounded-md border border-ember/35 bg-ember/15 px-2 py-0.5 text-[10px] font-medium text-ember-300">
              Role: Admin
            </span>
          </div>

          <div className="grid grid-cols-12">
            <div className="col-span-3 hidden border-r border-white/10 bg-charcoal/70 p-3 sm:block">
              <div className="space-y-1.5">
                {[
                  "Dashboard",
                  "Records",
                  "Workflows",
                  "Users & Roles",
                  "Reports",
                ].map((item, idx) => (
                  <div
                    key={item}
                    className={`rounded-lg px-2.5 py-1.5 text-[10px] font-medium ${
                      idx === 1
                        ? "bg-ember/20 text-ember-200 ring-1 ring-ember/40"
                        : "text-neutral-400"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-12 space-y-3 p-4 sm:col-span-9">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Active Modules", value: "06" },
                  { label: "User Roles", value: "04" },
                  { label: "API Status", value: "Synced" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-charcoal/85 p-2.5"
                  >
                    <div className="text-[9px] text-neutral-400">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-ember-300">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-charcoal/85">
                <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                  <span className="text-[10px] font-semibold text-warm">
                    Workflow Queue
                  </span>
                  <span className="rounded bg-dark-section px-2 py-0.5 text-[9px] text-neutral-400">
                    Filter: All
                  </span>
                </div>
                <div className="divide-y divide-white/5 text-[10px]">
                  {[
                    {
                      id: "REC-104",
                      item: "Client Onboarding Portal",
                      status: "Active",
                    },
                    {
                      id: "REC-105",
                      item: "Inventory Approval Flow",
                      status: "In Review",
                    },
                    {
                      id: "REC-106",
                      item: "Monthly Summary Export",
                      status: "Ready",
                    },
                  ].map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 px-3 py-2"
                    >
                      <span className="font-mono text-[9px] text-ember-400">
                        {row.id}
                      </span>
                      <span className="flex-1 truncate text-neutral-300">
                        {row.item}
                      </span>
                      <span className="rounded-full bg-ember/20 px-2 py-0.5 text-[9px] font-medium text-ember-300">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-end justify-between gap-2 rounded-xl border border-white/10 bg-charcoal/85 p-3">
                <div>
                  <div className="text-[10px] font-semibold text-warm">
                    Database Throughput
                  </div>
                  <div className="text-[9px] text-neutral-400">
                    PostgreSQL + REST API Layer
                  </div>
                </div>
                <div className="flex h-10 items-end gap-1.5">
                  {[35, 58, 48, 72, 64, 88, 78].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-2.5 rounded-t ${
                        i >= 5 ? "bg-ember" : "bg-ember/45"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}

export function AiSolutionsVisual() {
  return (
    <InteractiveTiltShowcase parallaxOffset={14}>
      <div
        className="relative mx-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="AI workflow visualization with conversational knowledge assistant, document retrieval nodes, and human validation"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-ember/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-section p-4 shadow-2xl shadow-charcoal/40 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-ember animate-pulse-soft" />
              <span className="text-xs font-semibold text-warm">
                AI Automation &amp; RAG Pipeline
              </span>
            </div>
            <span className="rounded-full border border-ember/35 bg-ember/15 px-2.5 py-0.5 text-[10px] font-medium text-ember-300">
              Human-in-the-Loop
            </span>
          </div>

          <div className="mt-4 grid grid-cols-4 items-center gap-2 text-center">
            {[
              { step: "01", title: "Documents", sub: "Approved Docs" },
              { step: "02", title: "Retrieval", sub: "Context Match" },
              { step: "03", title: "LLM API", sub: "Structured Gen" },
              { step: "04", title: "Validation", sub: "Human Review" },
            ].map((node, i) => (
              <div key={node.step}>
                <div
                  className={`rounded-xl border p-2.5 ${
                    i === 1 || i === 2
                      ? "border-ember/45 bg-ember/15"
                      : "border-white/10 bg-charcoal/85"
                  }`}
                >
                  <div className="font-mono text-[9px] text-ember-400">
                    {node.step}
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-warm">
                    {node.title}
                  </div>
                  <div className="text-[9px] text-neutral-400">{node.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-charcoal/90 p-3.5">
            <div className="flex justify-end">
              <div className="max-w-[82%] rounded-xl rounded-br-sm border border-ember/30 bg-ember/15 px-3 py-2 text-[11px] text-ember-200">
                Summarize warranty terms from our approved service policy
                document.
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ember text-[10px] font-bold text-white">
                AI
              </span>
              <div className="flex-1 rounded-xl rounded-tl-sm border border-white/10 bg-dark-section p-3">
                <p className="text-[11px] leading-relaxed text-neutral-200">
                  Retrieved 2 matching clauses from the approved policy
                  handbook. Key terms structured into summary points with source
                  links for verification.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="rounded border border-ember/40 bg-ember/15 px-2 py-0.5 text-[9px] font-medium text-ember-300">
                    Source: Policy_v2.pdf · §4.1
                  </span>
                  <span className="rounded border border-white/10 bg-charcoal px-2 py-0.5 text-[9px] text-neutral-300">
                    Confidence Check Passed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}

export function DataAnalyticsVisual() {
  return (
    <InteractiveTiltShowcase parallaxOffset={14}>
      <div
        className="relative mx-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="Business intelligence analytics dashboard with KPI cards, trend graph, category bars, and filters"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-ember/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-section p-4 shadow-2xl shadow-charcoal/40 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <div className="text-xs font-semibold text-warm">
                Business Intelligence View
              </div>
              <div className="text-[10px] text-neutral-400">
                Sample KPI Layout · Illustrative Structure
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="rounded-md border border-ember/45 bg-ember/20 px-2.5 py-1 font-medium text-ember-300">
                Quarterly
              </span>
              <span className="rounded-md border border-white/10 bg-charcoal px-2.5 py-1 text-neutral-400">
                All Channels
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              { title: "Data Sources", tag: "Connected", fill: "w-4/5" },
              { title: "KPI Views", tag: "Validated", fill: "w-11/12" },
              { title: "Refresh Mode", tag: "Scheduled", fill: "w-3/4" },
            ].map((kpi) => (
              <div
                key={kpi.title}
                className="rounded-xl border border-white/10 bg-charcoal/85 p-3"
              >
                <div className="text-[10px] text-neutral-400">{kpi.title}</div>
                <div className="mt-1 font-display text-xs font-bold text-warm">
                  {kpi.tag}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-neutral-800">
                  <div className={`h-full rounded-full bg-ember ${kpi.fill}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3.5 grid gap-3 sm:grid-cols-12">
            <div className="rounded-xl border border-white/10 bg-charcoal/85 p-3 sm:col-span-7">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-warm">Trend Comparison</span>
                <span className="text-ember-400">Normalized</span>
              </div>
              <svg
                viewBox="0 0 220 90"
                className="mt-2 h-24 w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="biAreaOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E8590C" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#E8590C" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="25"
                  x2="220"
                  y2="25"
                  stroke="#403D39"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="55"
                  x2="220"
                  y2="55"
                  stroke="#403D39"
                  strokeDasharray="3 3"
                />
                <path
                  d="M0 74 L36 62 L72 66 L108 42 L144 48 L180 26 L216 16 L216 86 L0 86 Z"
                  fill="url(#biAreaOrange)"
                />
                <AnimatedSparkPath
                  d="M0 74 L36 62 L72 66 L108 42 L144 48 L180 26 L216 16"
                  stroke="#E8590C"
                  strokeWidth={2.4}
                />
                {[
                  [36, 62],
                  [108, 42],
                  [180, 26],
                  [216, 16],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="3" fill="#FDBA74" />
                ))}
              </svg>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-charcoal/85 p-3 sm:col-span-5">
              <div className="text-[10px] font-semibold text-warm">
                Segment Breakdown
              </div>
              <div className="mt-2 space-y-2.5">
                {[
                  { label: "Sales", pct: "84%" },
                  { label: "Enquiries", pct: "68%" },
                  { label: "Operations", pct: "56%" },
                  { label: "Web Traffic", pct: "74%" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[9px] text-neutral-400">
                      <span>{row.label}</span>
                      <span className="text-ember-300">Active</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-neutral-800">
                      <div
                        style={{ width: row.pct }}
                        className="h-full rounded-full bg-gradient-to-r from-ember to-ember-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}

export function ApiIntegrationVisual() {
  return (
    <InteractiveTiltShowcase parallaxOffset={14}>
      <div
        className="relative mx-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="Technical architecture illustration showing connected applications, APIs, databases, and maintenance monitoring"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-3xl bg-ember/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-section p-5 shadow-2xl shadow-charcoal/40">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-semibold text-warm">
              Connected Systems &amp; API Architecture
            </span>
            <span className="rounded-md border border-ember/35 bg-ember/15 px-2 py-0.5 font-mono text-[10px] text-ember-300">
              REST · JSON · Auth
            </span>
          </div>

          <div className="relative mt-5 grid grid-cols-3 items-center gap-3">
            {/* Animated SVG Connection Beams behind the hub & nodes */}
            <svg
              viewBox="0 0 420 180"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path d="M118 28 C160 28, 165 90, 210 90" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />
              <path d="M118 90 L210 90" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />
              <path d="M118 152 C160 152, 165 90, 210 90" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />
              <path d="M210 90 C255 90, 260 28, 302 28" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />
              <path d="M210 90 L302 90" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />
              <path d="M210 90 C255 90, 260 152, 302 152" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.4" />

              <path d="M118 28 C160 28, 165 90, 210 90" stroke="#E8590C" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow" />
              <path d="M118 90 L210 90" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow-slow" />
              <path d="M118 152 C160 152, 165 90, 210 90" stroke="#E8590C" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow" style={{ animationDelay: "-1.5s" }} />
              <path d="M210 90 C255 90, 260 28, 302 28" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow-reverse" />
              <path d="M210 90 L302 90" stroke="#E8590C" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow-reverse" style={{ animationDelay: "-1.2s" }} />
              <path d="M210 90 C255 90, 260 152, 302 152" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" className="animate-beam-flow-slow" style={{ animationDelay: "-2s" }} />
            </svg>

            <div className="relative z-10 space-y-3">
              {[
                { title: "Website / App", sub: "Frontend UI" },
                { title: "Forms & CRM", sub: "Lead Sync" },
                { title: "Auth Layer", sub: "Access Control" },
              ].map((node) => (
                <div
                  key={node.title}
                  className="rounded-xl border border-white/10 bg-charcoal/85 p-2.5"
                >
                  <div className="text-[11px] font-semibold text-warm">
                    {node.title}
                  </div>
                  <div className="text-[9px] text-neutral-400">{node.sub}</div>
                </div>
              ))}
            </div>

            <div className="relative flex flex-col items-center justify-center">
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl border-2 border-ember/65 bg-gradient-to-b from-ember/25 to-charcoal p-3 text-center shadow-emberGlow">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ember-300">
                  API Hub
                </span>
                <span className="mt-1 text-[11px] font-bold text-warm">
                  Validation &amp; Routing
                </span>
                <span className="mt-1.5 flex items-center gap-1 text-[9px] text-ember-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-soft" />
                  Monitored
                </span>
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              {[
                { title: "Database", sub: "PostgreSQL" },
                { title: "Email & Alerts", sub: "SMTP / API" },
                { title: "3rd-Party APIs", sub: "Payments & Tools" },
              ].map((node) => (
                <div
                  key={node.title}
                  className="rounded-xl border border-white/10 bg-charcoal/85 p-2.5"
                >
                  <div className="text-[11px] font-semibold text-warm">
                    {node.title}
                  </div>
                  <div className="text-[9px] text-neutral-400">{node.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ember/30 bg-charcoal/85 px-3.5 py-2.5 text-[10px]">
            <span className="font-medium text-ember-300">
              Ongoing Maintenance:
            </span>
            <div className="flex flex-wrap gap-2 text-neutral-300">
              <span className="rounded bg-dark-section px-2 py-0.5">
                Error Handling
              </span>
              <span className="rounded bg-dark-section px-2 py-0.5">
                Updates
              </span>
              <span className="rounded bg-dark-section px-2 py-0.5">
                Checks
              </span>
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}

export function ServiceVisualBySlug({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "website-development":
      return <WebsiteDevVisual />;
    case "web-app-development":
      return <WebAppVisual />;
    case "ai-solutions":
      return <AiSolutionsVisual />;
    case "data-analytics":
      return <DataAnalyticsVisual />;
    case "api-integration-maintenance":
      return <ApiIntegrationVisual />;
  }
}
