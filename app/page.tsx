import Link from "next/link";
import HeroShowcase from "@/components/graphics/HeroShowcase";
import {
  AnimatedEcosystemBeams,
  HeroAmbientMotion,
} from "@/components/graphics/MotionGraphics";
import { WhyChooseUsGraphic } from "@/components/graphics/SectionVisuals";
import { PortfolioMockup } from "@/components/graphics/PortfolioMockups";
import StickyProcessSequence from "@/components/StickyProcessSequence";
import {
  ClipPathMaskReveal,
  KineticHeadline,
  KineticMarquee,
  MagneticWrapper,
  ScrollWordReveal,
  SpotlightCard,
  TextScramble,
} from "@/components/MotionPrimitives";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  DatabaseIcon,
  GraduationCapIcon,
  RocketIcon,
  ServiceIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { servicesList } from "@/lib/servicesData";
import { portfolioDemos } from "@/lib/portfolioData";

const marqueeCapabilities = [
  "Website Development",
  "Custom Web Applications",
  "AI Solutions & Automation",
  "Data Analytics & Dashboards",
  "API Integration & Maintenance",
  "Responsive UI Engineering",
];

const benefits = [
  {
    title: "Business-Focused Approach",
    description:
      "We start by understanding your goals and challenges before recommending a technical solution.",
  },
  {
    title: "Solutions Built Around Your Needs",
    description:
      "We focus on practical features, appropriate technologies, and a scope that suits your business.",
  },
  {
    title: "Modern Development Practices",
    description:
      "We prioritize responsive design, maintainable code, usability, performance, and security-conscious implementation.",
  },
  {
    title: "Clear Communication",
    description:
      "You receive clear project expectations, defined deliverables, and updates throughout the development process.",
  },
  {
    title: "Room to Grow",
    description:
      "We consider future improvements so your digital solution can evolve alongside your business.",
  },
];

const industryItems = [
  {
    name: "Startups and new businesses",
    summary: "Launch websites, MVPs, enquiry flows, and lightweight dashboards.",
    icon: RocketIcon,
  },
  {
    name: "Professional services",
    summary: "Service websites, booking enquiries, and CRM integrations.",
    icon: BriefcaseIcon,
  },
  {
    name: "Retail and e-commerce",
    summary: "Storefronts, product catalogues, and reporting dashboards.",
    icon: ShoppingBagIcon,
  },
  {
    name: "Education and training",
    summary: "Course portals, registration workflows, and enquiry systems.",
    icon: GraduationCapIcon,
  },
  {
    name: "HR and business operations",
    summary: "Internal portals, record management, and workflow tools.",
    icon: UsersIcon,
  },
  {
    name: "Data-driven businesses",
    summary: "KPI dashboards, data preparation, and reporting automation.",
    icon: DatabaseIcon,
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section — Charcoal Black to Deep Orange Gradient + Ambient Motion Graphics + Kinetic Typography + 3D Tilt Showcase */}
      <section className="relative overflow-hidden bg-hero-gradient pb-20 pt-14 text-warm sm:pb-28 sm:pt-20 lg:pt-24">
        <HeroAmbientMotion />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ember-300">
                <span className="h-2 w-2 rounded-full bg-ember animate-pulse-soft" />
                <TextScramble text="PIXELYTICS SOLUTIONS · AHMEDABAD & REMOTE" />
              </div>

              <KineticHeadline
                as="h1"
                text="Build Your Digital Future with"
                accentText="Smarter Technology."
                className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-warm sm:text-5xl lg:text-[3.375rem]"
              />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                We help businesses establish a powerful online presence,
                streamline operations, and make better decisions through modern
                web development, AI-powered solutions, and data analytics.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <MagneticWrapper>
                  <Link
                    href="/contact"
                    className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ember/30 transition-all hover:bg-ember-700 sm:w-auto"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRightIcon
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </MagneticWrapper>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-warm transition-colors hover:border-ember/60 hover:text-ember-300"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-6 text-xs font-semibold tracking-wide text-neutral-300 sm:text-sm">
                <span className="text-ember-300">Web Development</span>
                <span className="text-ember" aria-hidden="true">
                  ·
                </span>
                <span className="text-ember-300">AI Solutions</span>
                <span className="text-ember" aria-hidden="true">
                  ·
                </span>
                <span className="text-ember-300">Data Analytics</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Editorial Capability Ticker */}
      <KineticMarquee items={marqueeCapabilities} />

      {/* 2. Introduction Section — Alternating: Structured Graphic Left (Desktop), Narrative Right */}
      <section className="border-b border-border-warm bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal direction="left">
                <AnimatedEcosystemBeams />
              </Reveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <Reveal direction="right">
                <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                  Practical Digital Engineering
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
                  Technology That Moves Your Business Forward
                </h2>
                <ScrollWordReveal
                  text="Every business has unique challenges and opportunities. At Pixelytics Solutions, we create practical digital solutions that help businesses improve their online presence, simplify workflows, and turn ideas into working products."
                  className="mt-5 font-display text-lg font-medium leading-relaxed text-charcoal sm:text-xl"
                />
                <p className="mt-4 text-base leading-relaxed text-neutral-grey sm:text-lg">
                  From a professional business website to a custom web
                  application or an AI-powered workflow, our focus is on
                  building solutions around your actual business needs.
                </p>
                <div className="mt-7 flex flex-wrap gap-6 text-sm font-semibold">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-ember-700"
                  >
                    <span>About Pixelytics Solutions</span>
                    <ArrowRightIcon
                      size={15}
                      className="text-ember transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="group inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-ember-700"
                  >
                    <span>Explore Concept Demonstrations</span>
                    <ArrowRightIcon
                      size={15}
                      className="text-ember transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview — Balanced 5-Card Spotlight Grid */}
      <section className="bg-warm-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                What We Build
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.5rem]">
                Our Digital Solutions
              </h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-grey">
                From establishing your online presence to building intelligent
                applications, we provide practical technology solutions designed
                around your business requirements.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-charcoal shadow-sm transition-colors hover:border-ember hover:text-ember-700 md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-6">
            {servicesList.map((service, index) => {
              const colSpanClass = index < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <Reveal
                  key={service.slug}
                  delay={index * 0.06}
                  direction="up"
                  className={colSpanClass}
                >
                  <SpotlightCard className="group h-full rounded-2xl border border-border-warm bg-white shadow-soft transition-colors hover:border-ember/60 hover:shadow-card">
                    <Link
                      href={service.href}
                      className="flex h-full flex-col justify-between p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-charcoal text-ember-400 ring-1 ring-ember/25 transition-colors group-hover:bg-ember group-hover:text-white">
                            <ServiceIcon slug={service.slug} size={22} />
                          </span>
                          <span className="font-mono text-xs font-semibold text-neutral-400">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-xl font-bold text-charcoal transition-colors group-hover:text-ember-700">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-grey">
                          {service.homeSummary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center gap-1.5 border-t border-border-warm pt-4 text-sm font-semibold text-ember-700 group-hover:text-ember">
                        <span>Explore Service</span>
                        <ArrowRightIcon
                          size={15}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us — Alternating: Text Left, Architecture Graphic Right */}
      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal direction="left">
                <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                  Why Choose Pixelytics Solutions?
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
                  Technology Built Around Your Business
                </h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-grey">
                  We combine clear planning, modern engineering standards, and
                  honest communication so your digital investment solves actual
                  operational needs.
                </p>

                <ul className="mt-8 space-y-4">
                  {benefits.map((b) => (
                    <li
                      key={b.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-border-warm bg-white p-4 shadow-soft transition-colors hover:border-ember/45"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ember/15 text-ember-700">
                        <CheckIcon size={14} />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-charcoal sm:text-base">
                          {b.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-grey">
                          {b.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal direction="right" delay={0.08}>
                <WhyChooseUsGraphic />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Development Process — Brandmotion Sticky Pinned 5-Stage Scroll Sequence */}
      <StickyProcessSequence />

      {/* 6. Portfolio Preview — Scroll Clip-Path Aperture Reveals + Realistic Mockups */}
      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                Portfolio &amp; Demonstrations
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.5rem]">
                Explore How Ideas Become Digital Products
              </h2>
              <p className="mt-3 text-base text-neutral-grey">
                Self-initiated concept demonstrations illustrating our approach
                across responsive websites, business dashboards, RAG assistants,
                and KPI analytics.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-warm transition-colors hover:bg-ember hover:text-white md:self-auto"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {portfolioDemos.map((demo) => (
              <ClipPathMaskReveal key={demo.slug} className="h-full">
                <SpotlightCard className="group flex h-full flex-col rounded-3xl border border-border-warm bg-white shadow-soft transition-colors hover:border-ember/55 hover:shadow-card">
                  <article className="flex h-full flex-col">
                    <div className="bg-dark-section p-5 sm:p-6">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-ember/45 bg-ember/15 px-3 py-0.5 text-[11px] font-semibold text-ember-300">
                          {demo.badge}
                        </span>
                        <span className="text-xs font-medium text-neutral-400">
                          {demo.category}
                        </span>
                      </div>
                      <PortfolioMockup type={demo.mockupType} />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-charcoal transition-colors group-hover:text-ember-700">
                          <Link href={`/portfolio/${demo.slug}`}>
                            {demo.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-grey">
                          {demo.objective}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {demo.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-warm-secondary px-2 py-0.5 text-[11px] font-medium text-charcoal"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/portfolio/${demo.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-ember-700 hover:text-ember"
                        >
                          <span>Details</span>
                          <ArrowRightIcon size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </ClipPathMaskReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries Section */}
      <section className="border-t border-border-warm bg-warm-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-ember-700">
                Industries
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[2.5rem]">
                Solutions for Different Business Needs
              </h2>
              <p className="mt-3 text-base text-neutral-grey">
                We aim to support organizations across diverse operational
                models with practical, requirement-first digital products.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-ember-700 hover:text-ember md:self-auto"
            >
              <span>Explore All Industries</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industryItems.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Reveal key={ind.name} delay={idx * 0.05} direction="up">
                  <SpotlightCard className="group h-full rounded-2xl border border-border-warm bg-white p-6 shadow-soft transition-colors hover:border-ember/55">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember-700 transition-colors group-hover:bg-ember group-hover:text-white">
                        <Icon size={21} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold capitalize text-charcoal">
                          {ind.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-grey">
                          {ind.summary}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <CtaBanner
        heading="Have an Idea? Let's Build It."
        description="Tell us what you want to create, what challenge you want to solve, or what process you want to improve. Let's explore the right solution for your business."
        ctaLabel="Start Your Project"
        ctaHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
