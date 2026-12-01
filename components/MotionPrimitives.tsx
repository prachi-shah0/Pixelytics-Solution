"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * 1. KineticHeadline
 * Word-by-word blur-to-sharp kinetic typography entrance with weighted spring physics.
 */
export function KineticHeadline({
  text,
  accentText,
  as = "h1",
  className = "",
  accentClassName = "bg-gradient-to-r from-ember-400 via-ember to-ember-300 bg-clip-text text-transparent",
}: {
  text: string;
  accentText?: string;
  as?: "h1" | "h2";
  className?: string;
  accentClassName?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  const accentWords = accentText ? accentText.split(" ") : [];

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.055,
        delayChildren: prefersReduced ? 0 : 0.05,
      },
    },
  };

  const wordVariant = {
    hidden: prefersReduced
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 0, y: 22, filter: "blur(7px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        stiffness: 220,
        damping: 26,
      },
    },
  };

  const Tag = as === "h1" ? motion.h1 : motion.h2;

  return (
    <Tag
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`w-${idx}`}
          variants={wordVariant}
          className="mr-[0.26em] inline-block last:mr-0"
        >
          {word}
        </motion.span>
      ))}
      {accentWords.length > 0 && (
        <>
          {" "}
          {accentWords.map((word, idx) => (
            <motion.span
              key={`a-${idx}`}
              variants={wordVariant}
              className={`mr-[0.26em] inline-block last:mr-0 ${accentClassName}`}
            >
              {word}
            </motion.span>
          ))}
        </>
      )}
    </Tag>
  );
}

/**
 * 2. MagneticWrapper
 * Subtle magnetic cursor pull with spring return for primary CTAs and tactile buttons.
 */
export function MagneticWrapper({
  children,
  className = "",
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3. SpotlightCard
 * Cursor-tracking Deep Orange radial spotlight + crisp spring lift on hover.
 */
export function SpotlightCard({
  children,
  className = "",
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${
    dark ? "rgba(232, 89, 12, 0.16)" : "rgba(232, 89, 12, 0.10)"
  }, transparent 75%)`;

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function onMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * 4. InteractiveTiltShowcase
 * Brandmotion-inspired subtle 3D pointer perspective tilt + scroll parallax depth
 * for hero monitors and UI product mockups.
 */
export function InteractiveTiltShowcase({
  children,
  className = "",
  parallaxOffset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  parallaxOffset?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [parallaxOffset, -parallaxOffset]
  );

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 9);
    rawRotateX.set(-py * 7);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                y: scrollY,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 5. ScrollProgressLine
 * Scroll-linked horizontal beam that dynamically fills across multi-step timelines.
 */
export function ScrollProgressLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  return (
    <div
      ref={ref}
      className={`h-[2px] w-full overflow-hidden rounded-full bg-white/10 ${className}`}
      aria-hidden="true"
    >
      <motion.div
        style={prefersReduced ? { scaleX: 1 } : { scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-ember via-ember-400 to-ember-200"
      />
    </div>
  );
}

/**
 * 6. KineticMarquee
 * Continuous editorial capability ticker with pause-on-hover.
 */
export function KineticMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="relative select-none overflow-hidden border-y border-white/10 bg-dark-section py-4"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-dark-section to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-dark-section to-transparent" />
      <div className="marquee-track flex w-max animate-marquee items-center gap-10">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            className="flex items-center gap-10 font-display text-sm font-semibold uppercase tracking-[0.16em] text-neutral-300"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * 7. AnimatedSparkPath
 * Draws an SVG path smoothly on viewport entry using Framer Motion pathLength.
 */
export function AnimatedSparkPath({
  d,
  stroke = "#E8590C",
  strokeWidth = 2.5,
  strokeDasharray,
}: {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.path
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={strokeDasharray}
      initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/**
 * 8. BorderBeamFrame
 * Signature luminous conic-gradient light beam orbiting a crisp 1.5px border
 * around high-focus hero/CTA/stage frames.
 */
export function BorderBeamFrame({
  children,
  className = "",
  innerClassName = "",
  radiusClass = "rounded-3xl",
  durationSeconds = 7,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  radiusClass?: string;
  durationSeconds?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`relative overflow-hidden p-[1.5px] ${radiusClass} ${className}`}>
      {/* Static subtle base border */}
      <div
        className={`pointer-events-none absolute inset-0 ${radiusClass} border border-white/10`}
        aria-hidden="true"
      />
      {/* Orbiting Deep Orange light beam */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          style={{ animationDuration: `${durationSeconds}s` }}
          className="pointer-events-none absolute inset-[-120%] animate-spin bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,transparent_255deg,#E8590C_310deg,#FDBA74_335deg,transparent_360deg)] opacity-85"
        />
      )}
      <div className={`relative z-10 h-full w-full ${radiusClass} ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * 9. ClipPathMaskReveal
 * Brandmotion-style geometric aperture/curtain reveal tied to viewport scroll progress.
 * Smoothly opens from a subtle framed inset to full unclipped frame.
 */
export function ClipPathMaskReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 42%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(8% 5% 8% 5% round 24px)", "inset(0% 0% 0% 0% round 24px)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ clipPath, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 10. ScrollWordReveal
 * Editorial scroll-scrubbed statement where words illuminate from muted grey
 * to sharp charcoal as the user scrolls through the section.
 */
function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export function ScrollWordReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 88%", "end 52%"],
  });

  const words = text.split(" ");

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length);
        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * 11. TextScramble
 * Subtle, restrained technical monospace decode effect for short eyebrow labels.
 */
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/";

export function TextScramble({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!isInView || prefersReduced) {
      setDisplay(text);
      return;
    }

    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "·") return char;
            if (idx < iteration) return text[idx];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );
      iteration += 1.4;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 26);

    return () => window.clearInterval(interval);
  }, [isInView, prefersReduced, text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
