import type { Metadata } from "next";
import BlogDirectory from "@/components/BlogDirectory";
import { KineticHeadline } from "@/components/MotionPrimitives";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Blog & Resources — Web Development, AI & Data Analytics Guides",
  description:
    "Explore practical articles, guides, and plain-language explanations covering website development, AI automation, RAG, data analytics, web applications, and API integrations.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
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
              Insights &amp; Resources
            </span>
            <KineticHeadline
              as="h1"
              text="Practical Ideas for Building"
              accentText="Better Digital Products"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
            />
            <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Explore articles, guides, and practical explanations covering
              website development, AI, automation, data analytics, and digital
              business tools.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogDirectory />
        </div>
      </section>

      <CtaBanner
        heading="Want to Apply These Ideas to Your Business?"
        description="Tell us what you are planning to build or improve, and we can discuss a practical technical roadmap."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
