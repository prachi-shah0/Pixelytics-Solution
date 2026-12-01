import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { KineticHeadline } from "@/components/MotionPrimitives";
import CtaBanner from "@/components/CtaBanner";
import { generalFaqs } from "@/lib/faqData";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Answers to common questions about Pixelytics Solutions services, pricing factors, project timelines, custom applications, AI integration, and maintenance.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="relative overflow-hidden bg-hero-gradient py-16 text-warm sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ember-300">
            FAQ
          </span>
          <KineticHeadline
            as="h1"
            text="Frequently Asked"
            accentText="Questions"
            className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
          />
          <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
            Clear answers about our services, project approach, timelines,
            custom web applications, AI integration, and ongoing maintenance.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={generalFaqs} />
        </div>
      </section>

      <CtaBanner
        heading="Still Have Questions About Your Project?"
        description="Share a short summary of your goals, required features, and preferred timeline—we are glad to clarify how we can help."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
