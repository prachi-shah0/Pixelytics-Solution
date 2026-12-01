"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "scale" | "blur";
};

export default function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialByDirection = {
    up: { opacity: 0, y: 24 },
    left: { opacity: 0, x: -28 },
    right: { opacity: 0, x: 28 },
    scale: { opacity: 0, scale: 0.95 },
    blur: { opacity: 0, y: 16, filter: "blur(6px)" },
  }[direction];

  const animateByDirection = {
    up: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    scale: { opacity: 1, scale: 1 },
    blur: { opacity: 1, y: 0, filter: "blur(0px)" },
  }[direction];

  return (
    <motion.div
      className={className}
      initial={initialByDirection}
      whileInView={animateByDirection}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 190,
        damping: 26,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
