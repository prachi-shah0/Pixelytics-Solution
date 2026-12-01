import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioBySlug, portfolioDemos } from "@/lib/portfolioData";
import { PortfolioMockup } from "@/components/graphics/PortfolioMockups";
import {
  InteractiveTiltShowcase,
  KineticHeadline,
} from "@/components/MotionPrimitives";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";

export function generateStaticParams() {
  return portfolioDemos.map((demo) => ({ slug: demo.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const demo = getPortfolioBySlug(params.slug);
  if (!demo) {
    return { title: "Demonstration Not Found" };
  }
  return {
    title: `${demo.title} (${demo.badge})`,
    description: demo.objective,
    alternates: { canonical: `/portfolio/${demo.slug}` },
  };
}

export default function PortfolioDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const demo = getPortfolioBySlug(params.slug);
  if (!demo) notFound();

  const otherDemos = portfolioDemos.filter((d) => d.slug !== demo.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-16 text-warm sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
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
              href="/portfolio"
              className="transition-colors hover:text-ember-400"
            >
              Portfolio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ember-300">{demo.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-ember/45 bg-ember/15 px-3 py-1 text-xs font-semibold text-ember-300">
                  {demo.badge}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  {demo.category}
                </span>
              </div>
              <KineticHeadline
                as="h1"
                text={demo.title}
                className="mt-4 font-display text-3xl font-bold tracking-tight text-warm sm:text-4xl lg:text-5xl"
              />
              <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
                {demo.objective}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {demo.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-dark-section px-3 py-1 text-xs font-medium text-ember-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <InteractiveTiltShowcase parallaxOffset={12}>
                <div className="rounded-3xl border border-white/15 bg-dark-section p-5 shadow-2xl">
                  <PortfolioMockup type={demo.mockupType} />
                </div>
              </InteractiveTiltShowcase>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-3xl border border-border-warm bg-white p-7 shadow-soft sm:p-9">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  The Problem Addressed
                </h2>
                <p className="mt-3 text-base leading-relaxed text-neutral-grey">
                  {demo.problem}
                </p>

                <h2 className="mt-8 font-display text-2xl font-bold text-charcoal">
                  Technical Approach &amp; Solution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-neutral-grey">
                  {demo.solution}
                </p>

                <h2 className="mt-8 font-display text-2xl font-bold text-charcoal">
                  Intended Demonstration Outcome
                </h2>
                <p className="mt-3 text-base leading-relaxed text-neutral-grey">
                  {demo.outcome}
                </p>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-soft sm:p-7">
                <h2 className="font-display text-lg font-bold text-charcoal">
                  Key Demonstrated Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {demo.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/15 text-ember-700">
                        <CheckIcon size={12} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3 border-t border-border-warm pt-5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(demo.category)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember-700"
                  >
                    <span>Discuss a Similar Build</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                  <Link
                    href={demo.relatedServiceHref}
                    className="block text-center text-sm font-semibold text-ember-700 hover:text-ember"
                  >
                    {demo.relatedServiceLabel}
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-warm-secondary p-5 text-xs leading-relaxed text-neutral-grey">
                <strong className="text-charcoal">Disclosure:</strong> This
                entry is a {demo.badge.toLowerCase()} created to illustrate
                architecture and UI capabilities. It does not represent a client
                endorsement or guaranteed performance statistic.
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-border-warm pt-12">
            <h2 className="font-display text-2xl font-bold text-charcoal">
              More Concept Demonstrations
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {otherDemos.map((other) => (
                <Link
                  key={other.slug}
                  href={`/portfolio/${other.slug}`}
                  className="group rounded-2xl border border-border-warm bg-white p-5 shadow-soft transition-colors hover:border-ember/55"
                >
                  <span className="text-xs font-semibold text-ember-700">
                    {other.badge}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-ember-700">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-grey">
                    {other.objective}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Have a Project in Mind?"
        description="We can discuss your requirements and explore a suitable technical approach."
        ctaLabel="Start a Project Discussion"
        ctaHref="/contact"
      />
    </>
  );
}
