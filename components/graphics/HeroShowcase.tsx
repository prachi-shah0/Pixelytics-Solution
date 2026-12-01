"use client";

import React from "react";
import {
  AnimatedSparkPath,
  BorderBeamFrame,
  InteractiveTiltShowcase,
} from "../MotionPrimitives";

export default function HeroShowcase() {
  return (
    <InteractiveTiltShowcase parallaxOffset={18}>
      <div
        className="relative mx-auto w-full max-w-[600px] select-none py-4"
        role="img"
        aria-label="Illustration of a modern business dashboard, responsive website preview, AI automation workflow, and connected APIs"
      >
        {/* Ambient Deep Orange Glow */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-ember/25 via-ember-400/10 to-transparent blur-3xl"
          aria-hidden="true"
        />

        {/* Subtle Geometric Corner Rings */}
        <svg
          className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-ember/30"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="54"
            stroke="currentColor"
            strokeDasharray="4 6"
          />
          <circle
            cx="60"
            cy="60"
            r="34"
            stroke="currentColor"
            strokeOpacity="0.5"
          />
        </svg>

        {/* Main Desktop Monitor / Dashboard Showcase with Luminous Border Beam */}
        <BorderBeamFrame
          radiusClass="rounded-2xl"
          durationSeconds={7}
          className="shadow-2xl shadow-black/60"
          innerClassName="overflow-hidden bg-dark-section"
        >
          {/* Top Chrome Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-charcoal/95 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ember" />
            </div>
            <div className="flex items-center gap-2 rounded-md border border-white/10 bg-dark-section px-3 py-1 text-[11px] font-medium text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-soft" />
              <span>workspace.pixelytics.app</span>
            </div>
            <span className="rounded bg-ember/20 px-2 py-0.5 text-[10px] font-semibold text-ember-300">
              LIVE UI
            </span>
          </div>

          {/* Main Workspace Body */}
          <div className="grid grid-cols-12 gap-3 p-4 sm:p-5">
            {/* Sidebar Navigation */}
            <div className="col-span-3 hidden flex-col justify-between rounded-xl border border-white/10 bg-charcoal/80 p-3 sm:flex">
              <div className="space-y-2">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-ember/20 ring-1 ring-ember/50">
                    <span className="h-2 w-2 rounded-sm bg-ember" />
                  </span>
                  <span className="h-2 w-14 rounded bg-warm/80" />
                </div>
                {["Overview", "Web Portal", "AI Flows", "Analytics", "APIs"].map(
                  (label, idx) => (
                    <div
                      key={label}
                      className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] font-medium ${
                        idx === 0
                          ? "bg-ember/20 text-ember-200 ring-1 ring-ember/40"
                          : "text-neutral-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 0 ? "bg-ember" : "bg-neutral-600"
                        }`}
                      />
                      <span className="truncate">{label}</span>
                    </div>
                  )
                )}
              </div>
              <div className="mt-4 rounded-lg border border-ember/25 bg-ember/10 p-2">
                <div className="text-[9px] font-semibold uppercase tracking-wider text-ember-300">
                  System Health
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-ember to-ember-300" />
                </div>
              </div>
            </div>

            {/* Primary Dashboard Canvas */}
            <div className="col-span-12 space-y-3 sm:col-span-9">
              {/* Top Module Summary Row */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: "Web Platform", tag: "Responsive", bars: [45, 65, 86] },
                  { label: "AI Pipeline", tag: "Grounded", bars: [55, 78, 92] },
                  { label: "Data Insights", tag: "Structured", bars: [42, 72, 88] },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl border border-white/10 bg-charcoal/85 p-2.5"
                  >
                    <div className="truncate text-[10px] font-semibold text-warm">
                      {card.label}
                    </div>
                    <div className="mt-1 text-[9px] font-medium text-ember-400">
                      {card.tag}
                    </div>
                    <div className="mt-2.5 flex h-5 items-end gap-1">
                      {card.bars.map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`w-full rounded-sm ${
                            i === 2
                              ? "bg-ember"
                              : i === 1
                                ? "bg-ember/65"
                                : "bg-ember/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Analytics Area Chart Card with Animated SVG Path */}
              <div className="rounded-xl border border-white/10 bg-charcoal/85 p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-warm">
                      Digital Operations Overview
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      Unified Web, Analytics &amp; Automation View
                    </div>
                  </div>
                  <span className="rounded-full border border-ember/35 bg-ember/15 px-2 py-0.5 text-[10px] font-medium text-ember-300">
                    Interactive
                  </span>
                </div>

                <svg
                  viewBox="0 0 340 105"
                  className="mt-3 h-24 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="heroAreaGradOrange"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#E8590C" stopOpacity="0.42" />
                      <stop
                        offset="100%"
                        stopColor="#E8590C"
                        stopOpacity="0.01"
                      />
                    </linearGradient>
                  </defs>
                  {[20, 48, 76].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="340"
                      y2={y}
                      stroke="#403D39"
                      strokeOpacity="0.5"
                      strokeDasharray="3 4"
                    />
                  ))}
                  <path
                    d="M0 86 C35 80, 52 62, 86 60 C120 58, 138 40, 174 44 C210 48, 232 22, 268 24 C298 26, 316 14, 340 10 L340 102 L0 102 Z"
                    fill="url(#heroAreaGradOrange)"
                  />
                  <AnimatedSparkPath
                    d="M0 86 C35 80, 52 62, 86 60 C120 58, 138 40, 174 44 C210 48, 232 22, 268 24 C298 26, 316 14, 340 10"
                    stroke="#E8590C"
                    strokeWidth={2.5}
                  />
                  <AnimatedSparkPath
                    d="M0 92 C45 88, 75 74, 118 76 C160 78, 195 56, 240 52 C285 48, 312 36, 340 30"
                    stroke="#FDBA74"
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                  />
                  {[
                    [86, 60],
                    [174, 44],
                    [268, 24],
                    [336, 11],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r="5"
                        fill="#E8590C"
                        fillOpacity="0.28"
                      />
                      <circle cx={cx} cy={cy} r="2.8" fill="#FDBA74" />
                    </g>
                  ))}
                </svg>
              </div>

              {/* Bottom Dual Mini Panels */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-charcoal/85 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-warm">
                      AI Workflow Nodes
                    </span>
                    <span className="h-2 w-2 rounded-full bg-ember animate-pulse-soft" />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-1 text-[9px] text-neutral-300">
                    <span className="rounded border border-white/10 bg-dark-section px-1.5 py-1">
                      Docs
                    </span>
                    <span className="h-px flex-1 bg-ember/70" />
                    <span className="rounded border border-ember/45 bg-ember/20 px-1.5 py-1 text-ember-200">
                      RAG
                    </span>
                    <span className="h-px flex-1 bg-ember/70" />
                    <span className="rounded border border-white/10 bg-dark-section px-1.5 py-1">
                      Review
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-charcoal/85 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-warm">
                      Connected APIs
                    </span>
                    <span className="text-[9px] font-medium text-ember-400">
                      REST
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-center justify-between text-[9px] text-neutral-400">
                      <span>Auth &amp; DB Sync</span>
                      <span className="text-ember-300">Active</span>
                    </div>
                    <div className="flex items-center justify-between text-[9px] text-neutral-400">
                      <span>Webhook Relay</span>
                      <span className="text-ember-300">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BorderBeamFrame>

        {/* Floating Panels */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:block">
          <div className="rounded-2xl border border-ember/35 bg-charcoal/95 p-3 shadow-xl shadow-black/50 backdrop-blur sm:absolute sm:-bottom-5 sm:-left-6 sm:w-48 sm:animate-float-slow">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-ember-300">
                Responsive Web
              </span>
              <span className="h-2 w-2 rounded-full bg-ember" />
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-warm/85" />
              <div className="h-1.5 w-full rounded bg-neutral-600" />
              <div className="h-1.5 w-5/6 rounded bg-neutral-600" />
              <div className="mt-2 flex gap-1.5 pt-1">
                <span className="h-4 w-14 rounded bg-ember" />
                <span className="h-4 w-12 rounded border border-white/15 bg-white/5" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-dark-card/95 p-3 shadow-xl shadow-black/50 backdrop-blur sm:absolute sm:-right-5 sm:-top-5 sm:w-52 sm:animate-float-delayed">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-ember/20 text-[10px] font-bold text-ember-300 ring-1 ring-ember/45">
                AI
              </span>
              <div>
                <div className="text-[10px] font-semibold text-warm">
                  Knowledge Retrieval
                </div>
                <div className="text-[9px] text-neutral-400">
                  Grounded &amp; validated
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[9px] text-ember-300">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              <span>Citations linked to source</span>
            </div>
          </div>
        </div>
      </div>
    </InteractiveTiltShowcase>
  );
}
