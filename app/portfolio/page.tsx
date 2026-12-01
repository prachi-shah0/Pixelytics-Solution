import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import { KineticHeadline } from "@/components/MotionPrimitives";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Portfolio & Concept Demonstrations",
  description:
    "Explore self-initiated concept demonstrations by Pixelytics Solutions across responsive business websites, operational dashboards, AI knowledge assistants, and analytics interfaces.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-16 text-warm sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ember-300">
              Portfolio &amp; Demonstrations
            </span>
            <KineticHeadline
              as="h1"
              text="Explore How Ideas Can Become"
              accentText="Digital Products"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
            />
            <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Our portfolio is intended to showcase practical approaches to
              website development, application design, AI integration, and data
              analytics. Each demonstration outlines the problem, technical
              approach, architecture, and intended value clearly.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-ember/30 bg-dark-section px-4 py-2.5 text-xs text-neutral-300 sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-ember" />
              <span>
                All items below are clearly labeled as{" "}
                <strong className="text-ember-300">
                  Concept Demonstrations
                </strong>{" "}
                or{" "}
                <strong className="text-ember-300">
                  Self-Initiated Projects
                </strong>{" "}
                — not fabricated client case studies.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioGrid />
        </div>
      </section>

      <CtaBanner
        heading="Have a Project in Mind?"
        description="We can discuss your requirements and explore a suitable technical approach."
        ctaLabel="Start a Project Discussion"
        ctaHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
