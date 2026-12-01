import Link from "next/link";
import type { ServiceDefinition } from "@/lib/servicesData";
import { ServiceVisualBySlug } from "./graphics/ServiceVisuals";
import { ServiceSecondaryVisual } from "./graphics/SectionVisuals";
import { ArrowRightIcon, CheckIcon, ServiceIcon, ShieldIcon } from "./Icons";
import {
  BorderBeamFrame,
  KineticHeadline,
  MagneticWrapper,
  SpotlightCard,
  TextScramble,
} from "./MotionPrimitives";
import FaqAccordion from "./FaqAccordion";
import CtaBanner from "./CtaBanner";
import Reveal from "./Reveal";

export default function ServiceDetailTemplate({
  service,
}: {
  service: ServiceDefinition;
}) {
  return (
    <>
      {/* 1. Service Hero — Charcoal-to-Deep-Orange Gradient, Text Left + 3D Tilt Visual Right */}
      <section className="relative overflow-hidden bg-hero-gradient pb-20 pt-14 text-warm sm:pb-24 sm:pt-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-ember/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-neutral-400"
          >
            <Link href="/" className="transition-colors hover:text-ember-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="transition-colors hover:text-ember-400"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ember-300">{service.title}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ember-300">
                <ServiceIcon
                  slug={service.slug}
                  size={14}
                  className="text-ember-400"
                />
                <TextScramble text={service.eyebrow.toUpperCase()} />
              </span>
              <KineticHeadline
                as="h1"
                text={service.heroHeading}
                className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-warm sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]"
              />
              <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                {service.heroIntro}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagneticWrapper>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-ember/25 transition-all hover:bg-ember-700 sm:w-auto"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRightIcon
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </MagneticWrapper>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-warm transition-colors hover:border-ember/60 hover:text-ember-300"
                >
                  All Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisualBySlug slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Offerings Section — Alternating: Visual Left (Desktop), Content Right */}
      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal direction="left">
                <ServiceSecondaryVisual slug={service.slug} />
              </Reveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <Reveal direction="right">
                <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                  Scope &amp; Deliverables
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
                  {service.offeringsTitle}
                </h2>
                <p className="mt-3 text-neutral-grey">
                  Practical capabilities structured around your business goals,
                  timeline, and technical environment.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {service.offerings.map((item) => (
                    <SpotlightCard
                      key={item.title}
                      className="group rounded-2xl border border-border-warm bg-white p-5 shadow-soft transition-colors hover:border-ember/55"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ember/15 text-ember-700">
                          <CheckIcon size={14} />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-charcoal">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="mt-1.5 text-sm leading-relaxed text-neutral-grey">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Secondary Features / Capabilities / Use Cases */}
      <section className="border-y border-border-warm bg-warm-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                Built for Real Use
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-charcoal">
                {service.secondarySectionTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-grey sm:text-base">
                Every implementation is scoped transparently so you understand
                what is included, what dependencies apply, and how it can evolve
                over time.
              </p>

              {service.callout && (
                <BorderBeamFrame
                  radiusClass="rounded-2xl"
                  durationSeconds={8}
                  className="mt-6"
                  innerClassName="bg-charcoal p-6 text-warm"
                >
                  <div className="flex items-center gap-2 text-ember-300">
                    <ShieldIcon size={18} className="text-ember-400" />
                    <h3 className="font-display text-base font-semibold">
                      {service.callout.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                    {service.callout.body}
                  </p>
                  {service.callout.tags && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.callout.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-ember/35 bg-ember/15 px-2.5 py-1 text-xs font-medium text-ember-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </BorderBeamFrame>
              )}
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {service.secondaryItems.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.04} direction="scale">
                    <div className="h-full rounded-2xl border border-border-warm bg-white p-5 shadow-soft transition-colors hover:border-ember/45">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-charcoal font-mono text-xs font-semibold text-ember-300">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-base font-semibold text-charcoal">
                          {item.title}
                        </h3>
                      </div>
                      {item.description && (
                        <p className="mt-2.5 text-sm leading-relaxed text-neutral-grey">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Process Section */}
      <section className="relative overflow-hidden bg-dark-section py-20 text-warm sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-ember-400">
              Structured Execution
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-warm sm:text-4xl">
              {service.processTitle}
            </h2>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.processSteps.map((step, index) => (
              <li key={step}>
                <SpotlightCard
                  dark
                  className="group h-full rounded-2xl border border-white/10 bg-charcoal/90 p-6 transition-colors hover:border-ember/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ember/15 font-mono text-sm font-bold text-ember-300 ring-1 ring-ember/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-medium text-neutral-500">
                      Step {index + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-200 sm:text-base">
                    {step}
                  </p>
                </SpotlightCard>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Service-Specific FAQs */}
      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
              {service.title} FAQs
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <CtaBanner
        heading={service.ctaHeading}
        description={service.ctaDescription}
        ctaLabel={service.ctaLabel}
        ctaHref={`/contact?service=${encodeURIComponent(service.title)}`}
        secondaryLabel="View Concept Demonstrations"
        secondaryHref="/portfolio"
      />
    </>
  );
}
