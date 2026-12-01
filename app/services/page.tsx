import type { Metadata } from "next";
import Link from "next/link";
import { servicesList } from "@/lib/servicesData";
import { ServiceVisualBySlug } from "@/components/graphics/ServiceVisuals";
import { KineticHeadline } from "@/components/MotionPrimitives";
import { ArrowRightIcon, CheckIcon, ServiceIcon } from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services — Web Development, Web Apps, AI, Analytics & APIs",
  description:
    "Explore practical technology services from Pixelytics Solutions: Website Development, Custom Web Applications, AI Solutions & Automation, Data Analytics, and API Integration & Maintenance.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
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
              Our Services
            </span>
            <KineticHeadline
              as="h1"
              text="Practical Technology."
              accentText="Meaningful Business Outcomes."
              className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
            />
            <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
              At Pixelytics Solutions, we develop digital products and
              technology solutions that help businesses improve their online
              presence, streamline operations, and use data more effectively.
            </p>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              Our services cover the complete journey from establishing your
              digital presence to building custom applications and integrating
              intelligent capabilities.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {servicesList.map((svc) => (
                <a
                  key={svc.slug}
                  href={`#${svc.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-ember/60 hover:text-ember-300"
                >
                  <ServiceIcon
                    slug={svc.slug}
                    size={14}
                    className="text-ember-400"
                  />
                  <span>{svc.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div>
        {servicesList.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`scroll-mt-24 py-20 sm:py-24 ${
                isEven
                  ? "border-y border-border-warm bg-warm-secondary"
                  : "bg-warm"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Reveal direction={isEven ? "right" : "left"}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-ember-400 ring-1 ring-ember/30">
                          <ServiceIcon slug={service.slug} size={22} />
                        </span>
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-ember-700">
                          Service 0{index + 1}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-3xl font-bold text-charcoal sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-neutral-grey">
                        {service.overviewDescription}
                      </p>

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                          Key Capabilities
                        </h3>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {service.offerings.slice(0, 6).map((item) => (
                            <li
                              key={item.title}
                              className="flex items-start gap-2 text-sm text-charcoal"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/15 text-ember-700">
                                <CheckIcon size={12} />
                              </span>
                              <span>{item.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-grey">
                          Suitable For
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {service.suitableFor.map((type) => (
                            <span
                              key={type}
                              className="rounded-lg border border-border-warm bg-white px-3 py-1 text-xs font-medium text-charcoal"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm font-semibold text-warm transition-colors hover:bg-ember hover:text-white"
                        >
                          <span>Explore {service.title}</span>
                          <ArrowRightIcon size={15} />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="text-sm font-semibold text-ember-700 hover:text-ember"
                        >
                          {service.ctaLabel}
                        </Link>
                      </div>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Reveal direction={isEven ? "left" : "right"} delay={0.08}>
                      <ServiceVisualBySlug slug={service.slug} />
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner
        heading="Let's Find the Right Solution"
        description="Not sure which service you need? Tell us about your business challenge, and we can discuss suitable options."
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
        secondaryLabel="Read Frequently Asked Questions"
        secondaryHref="/faq"
      />
    </>
  );
}
