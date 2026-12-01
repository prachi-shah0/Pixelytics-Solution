import type { Metadata } from "next";
import Link from "next/link";
import { AboutArchitectureGraphic } from "@/components/graphics/SectionVisuals";
import {
  ClipPathMaskReveal,
  InteractiveTiltShowcase,
  KineticHeadline,
  SpotlightCard,
  TextScramble,
} from "@/components/MotionPrimitives";
import {
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  MapPinIcon,
  ServiceIcon,
  SparklesIcon,
} from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { servicesList } from "@/lib/servicesData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Pixelytics Solutions",
  description:
    "Learn about Pixelytics Solutions—an independent digital solutions initiative in Ahmedabad focused on website development, custom web applications, AI capabilities, and data analytics.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    num: "01",
    title: "Understand Before Building",
    description:
      "Every engagement begins by listening closely to your workflow, goals, and practical constraints.",
  },
  {
    num: "02",
    title: "Keep Technology Practical",
    description:
      "We choose dependable, well-suited tools over unnecessary hype or over-engineered stacks.",
  },
  {
    num: "03",
    title: "Focus on Quality",
    description:
      "Clean code structure, responsive interfaces, usability, and security-conscious setup come standard.",
  },
  {
    num: "04",
    title: "Communicate Clearly",
    description:
      "Honest expectations, transparent scope, and plain-language updates without jargon.",
  },
  {
    num: "05",
    title: "Improve Continuously",
    description:
      "Refining engineering craft, evaluation practices, and maintainability across every build.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-16 text-warm sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ember-300">
                <TextScramble text="ABOUT PIXELYTICS SOLUTIONS" />
              </span>
              <KineticHeadline
                as="h1"
                text="Building Digital Experiences."
                accentText="Enabling Smarter Growth."
                className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-warm sm:text-4xl lg:text-[3.1rem]"
              />
              <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                Pixelytics Solutions is an independent digital solutions
                initiative focused on website development, custom web
                applications, AI-powered capabilities, and data analytics.
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-400">
                Our goal is to help businesses turn ideas into useful digital
                products, improve selected workflows, and establish a stronger
                online presence through practical technology.
              </p>

              <div className="mt-7 inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-dark-section px-4 py-2.5 text-sm text-neutral-300">
                <MapPinIcon size={17} className="shrink-0 text-ember-400" />
                <span>
                  Based in {siteConfig.location} · Serving India &amp;
                  International Markets Remotely
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClipPathMaskReveal>
                <InteractiveTiltShowcase parallaxOffset={14}>
                  <AboutArchitectureGraphic />
                </InteractiveTiltShowcase>
              </ClipPathMaskReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal direction="left">
              <div className="h-full rounded-3xl border border-border-warm bg-white p-8 shadow-soft sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal text-ember-400">
                  <CompassIcon size={22} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                  Our Mission
                </h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-grey">
                  To make useful digital technology more accessible to
                  businesses through thoughtful development, reliable
                  implementation, and solutions aligned with real requirements.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08}>
              <div className="h-full rounded-3xl border border-ember/30 bg-charcoal p-8 text-warm shadow-card sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ember/15 text-ember-300 ring-1 ring-ember/45">
                  <SparklesIcon size={22} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-warm sm:text-3xl">
                  Our Vision
                </h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-300">
                  To grow into a trusted digital technology partner for
                  businesses in India and international markets by delivering
                  solutions that prioritize usability, maintainability, and
                  business value.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-warm-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
              Guiding Principles
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
              Our Values
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((val, idx) => (
              <Reveal key={val.num} delay={idx * 0.05} direction="up">
                <SpotlightCard className="group flex h-full flex-col rounded-2xl border border-border-warm bg-white p-6 shadow-soft transition-colors hover:border-ember/55">
                  <span className="font-mono text-xs font-bold text-ember-700">
                    {val.num}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-charcoal">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-grey">
                    {val.description}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                Capabilities
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
                What We Do
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-grey">
                We work across website development, custom web applications, AI
                integrations, data analytics, APIs, and maintenance.
              </p>
              <p className="mt-3 text-base leading-relaxed text-neutral-grey">
                Each project is evaluated individually so that the recommended
                solution matches its intended purpose and available resources.
              </p>
              <div className="mt-6">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm font-semibold text-warm transition-colors hover:bg-ember hover:text-white"
                >
                  <span>Explore Our Services</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {servicesList.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={svc.href}
                    className="group flex items-start gap-3.5 rounded-2xl border border-border-warm bg-white p-5 shadow-soft transition-colors hover:border-ember/55"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember-700 transition-colors group-hover:bg-ember group-hover:text-white">
                      <ServiceIcon slug={svc.slug} size={19} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-charcoal group-hover:text-ember-700">
                        {svc.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-grey">
                        {svc.homeSummary}
                      </p>
                    </div>
                  </Link>
                ))}
                <div className="flex items-start gap-3.5 rounded-2xl border border-ember/35 bg-charcoal p-5 text-warm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/20 text-ember-300">
                    <CheckIcon size={18} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-warm">
                      Tailored Scope
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                      Every recommendation is matched to your business size,
                      timeline, and real operational priorities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Let's Work Together"
        description="If you are starting a business, improving an existing website, or exploring a new digital product, we welcome a conversation about your requirements."
        ctaLabel="Get in Touch"
        ctaHref="/contact"
        secondaryLabel="View Concept Demonstrations"
        secondaryHref="/portfolio"
      />
    </>
  );
}
