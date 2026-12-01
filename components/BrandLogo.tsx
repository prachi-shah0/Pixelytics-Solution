import React from "react";

type BrandLogoProps = {
  variant?: "dark" | "light";
  showTagline?: boolean;
};

export default function BrandLogo({
  variant = "dark",
  showTagline = false,
}: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <span className="group inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-1 transition-all duration-300 group-hover:scale-105 ${
          isLightText
            ? "bg-warm shadow-md shadow-black/30 ring-1 ring-ember/45 group-hover:ring-ember"
            : "bg-white shadow-soft ring-1 ring-border-warm group-hover:ring-ember/60"
        }`}
      >
        <img
          src="/pixelytics-logo.png"
          alt="Pixelytics Solutions logo"
          width={36}
          height={36}
          className="h-9 w-9 object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.1rem] font-bold tracking-tight ${
            isLightText ? "text-warm" : "text-charcoal"
          }`}
        >
          Pixelytics <span className="text-ember">Solutions</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.12em] ${
              isLightText ? "text-neutral-400" : "text-neutral-grey"
            }`}
          >
            Data Analytics &amp; AI/ML Solutions
          </span>
        )}
      </span>
    </span>
  );
}
