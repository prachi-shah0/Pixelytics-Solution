import React from "react";

/**
 * HeroAmbientMotion
 * Lightweight GPU-accelerated fluid mesh gradient drift + masked grid +
 * subtle floating Pixelytics pixel motes (echoing the pixel squares in the real brand logo).
 */
export function HeroAmbientMotion() {
  const motes = [
    { left: "12%", top: "24%", size: 8, delay: "0s", color: "bg-ember/55" },
    { left: "28%", top: "72%", size: 6, delay: "1.8s", color: "bg-ember-300/45" },
    { left: "48%", top: "18%", size: 7, delay: "3.1s", color: "bg-warm/20" },
    { left: "66%", top: "78%", size: 9, delay: "0.9s", color: "bg-ember/45" },
    { left: "84%", top: "28%", size: 7, delay: "2.4s", color: "bg-ember-300/50" },
    { left: "92%", top: "64%", size: 6, delay: "4.2s", color: "bg-warm/25" },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Fluid Drifting Mesh Aura */}
      <div className="animate-mesh-drift absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-ember/25 via-ember-400/10 to-transparent blur-3xl will-change-transform" />
      <div
        className="animate-mesh-drift absolute -bottom-28 -left-24 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-ember/15 via-ember-300/5 to-transparent blur-3xl will-change-transform"
        style={{ animationDelay: "-7s" }}
      />

      {/* Masked Architectural Grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_45%,#000_45%,transparent_100%)]" />

      {/* Subtle Rising Pixel Motes (matching Pixelytics brand logo pixels) */}
      {motes.map((mote, i) => (
        <span
          key={i}
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
          }}
          className={`animate-pixel-rise absolute rounded-[2px] ${mote.color}`}
        />
      ))}
    </div>
  );
}

/**
 * AnimatedEcosystemBeams
 * Magic UI-inspired SVG Animated Beam Motion Graphic showing how Pixelytics connects
 * Websites, Custom Apps, Data, AI Automation, Dashboards, and APIs through one cohesive hub.
 */
export function AnimatedEcosystemBeams() {
  const leftNodes = [
    { label: "Websites", sub: "SEO & Enquiries" },
    { label: "Web Apps", sub: "Portals & Tools" },
    { label: "Raw Data", sub: "Records & DBs" },
  ];

  const rightNodes = [
    { label: "AI Flows", sub: "RAG & Automation" },
    { label: "Dashboards", sub: "Validated KPIs" },
    { label: "APIs", sub: "Connected Care" },
  ];

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-charcoal p-6 text-warm shadow-card sm:p-7"
      role="img"
      aria-label="Animated motion graphic illustrating connected data beams flowing across websites, web applications, AI automation, data analytics, and APIs through Pixelytics Solutions"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dots-dark opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="font-display text-xs font-bold uppercase tracking-wider text-warm">
          Connected Digital Ecosystem
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ember/40 bg-ember/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ember-300">
          <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-soft" />
          Live Data Flow
        </span>
      </div>

      {/* Interactive SVG Beam Diagram */}
      <div className="relative z-10 mt-6 grid grid-cols-12 items-center gap-2 sm:gap-3">
        {/* Background Curved SVG Beams */}
        <svg
          viewBox="0 0 420 220"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ecoBeamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E8590C" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#FDBA74" stopOpacity="1" />
              <stop offset="100%" stopColor="#E8590C" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Static subtle paths */}
          <path d="M98 36 C155 36, 165 110, 210 110" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
          <path d="M98 110 L210 110" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
          <path d="M98 184 C155 184, 165 110, 210 110" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />

          <path d="M210 110 C255 110, 265 36, 322 36" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
          <path d="M210 110 L322 110" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
          <path d="M210 110 C255 110, 265 184, 322 184" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />

          {/* Animated glowing pulse beams */}
          <path
            d="M98 36 C155 36, 165 110, 210 110"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow"
          />
          <path
            d="M98 110 L210 110"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow-slow"
          />
          <path
            d="M98 184 C155 184, 165 110, 210 110"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow"
            style={{ animationDelay: "-1.4s" }}
          />
          <path
            d="M210 110 C255 110, 265 36, 322 36"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow-reverse"
          />
          <path
            d="M210 110 L322 110"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow-reverse"
            style={{ animationDelay: "-1.1s" }}
          />
          <path
            d="M210 110 C255 110, 265 184, 322 184"
            stroke="url(#ecoBeamGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-beam-flow-slow"
            style={{ animationDelay: "-2s" }}
          />
        </svg>

        {/* Left Nodes */}
        <div className="col-span-4 space-y-3">
          {leftNodes.map((node) => (
            <div
              key={node.label}
              className="rounded-xl border border-white/10 bg-dark-section/95 px-3 py-2.5 backdrop-blur transition-colors hover:border-ember/50"
            >
              <div className="font-display text-xs font-semibold text-warm">
                {node.label}
              </div>
              <div className="text-[10px] text-neutral-400">{node.sub}</div>
            </div>
          ))}
        </div>

        {/* Center Pixelytics Brand Hub with Orbiting Ring */}
        <div className="col-span-4 flex items-center justify-center">
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#E8590C"
                strokeOpacity="0.45"
                strokeDasharray="6 8"
                strokeWidth="1.4"
              />
              <circle cx="50" cy="4" r="3" fill="#FDBA74" />
            </svg>
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-warm p-2 shadow-emberGlow ring-2 ring-ember/60">
              <img
                src="/pixelytics-logo.png"
                alt="Pixelytics Solutions"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Nodes */}
        <div className="col-span-4 space-y-3">
          {rightNodes.map((node) => (
            <div
              key={node.label}
              className="rounded-xl border border-white/10 bg-dark-section/95 px-3 py-2.5 text-right backdrop-blur transition-colors hover:border-ember/50"
            >
              <div className="font-display text-xs font-semibold text-warm">
                {node.label}
              </div>
              <div className="text-[10px] text-neutral-400">{node.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-dark-section/80 px-3.5 py-2.5 text-[11px]">
        <span className="font-medium text-ember-300">Requirement-First Delivery</span>
        <span className="text-neutral-400">Unified Stack · Maintainable Code</span>
      </div>
    </div>
  );
}
