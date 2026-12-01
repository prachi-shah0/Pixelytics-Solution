import type { Metadata } from "next";
import Link from "next/link";
import { KineticHeadline, SpotlightCard } from "@/components/MotionPrimitives";
import {
  BriefcaseIcon,
  CheckIcon,
  DatabaseIcon,
  GraduationCapIcon,
  RocketIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries — Digital Solutions for Different Business Needs",
  description:
    "Requirement-first websites, custom web applications, AI automation, and data analytics tailored for startups, professional services, retail, education, HR, and data-driven businesses.",
  alternates: { canonical: "/industries" },
};

const industries = [
  {
    name: "Startups & New Businesses",
    tag: "Launch & Validate",
    icon: RocketIcon,
    accent: "from-ember/25 via-ember/5 to-transparent",
    description:
      "Establish credibility quickly and validate early digital products without unnecessary overhead.",
    solutions: [
      "Launch websites",
      "Landing pages",
      "MVPs",
      "Enquiry forms",
      "Lightweight dashboards",
    ],
  },
  {
    name: "Professional Services",
    tag: "Enquiries & Client Flow",
    icon: BriefcaseIcon,
    accent: "from-ember-300/20 via-ember/5 to-transparent",
    description:
      "Present specialized expertise clearly and streamline client intake and follow-up workflows.",
    solutions: [
      "Service websites",
      "Portfolio pages",
      "Booking enquiries",
      "CRM integrations",
      "Automated follow-ups",
    ],
  },
  {
    name: "Retail & E-commerce",
    tag: "Storefronts & Insights",
    icon: ShoppingBagIcon,
    accent: "from-ember/25 via-ember-400/10 to-transparent",
    description:
      "Showcase catalogues cleanly across devices and organize sales and enquiry data for review.",
    solutions: [
      "Storefronts",
      "Product catalogues",
      "Enquiry workflows",
      "Reporting dashboards",
    ],
  },
  {
    name: "Education & Training",
    tag: "Programs & Admissions",
    icon: GraduationCapIcon,
    accent: "from-ember-300/20 via-ember/5 to-transparent",
    description:
      "Help prospective learners explore courses, submit enquiries, and register through structured flows.",
    solutions: [
      "Course information websites",
      "Enquiry systems",
      "Registration workflows",
      "Internal dashboards",
    ],
  },
  {
    name: "HR & Business Operations",
    tag: "Internal Systems",
    icon: UsersIcon,
    accent: "from-ember/25 via-ember/5 to-transparent",
    description:
      "Replace scattered spreadsheets with structured portals, record management, and connected tools.",
    solutions: [
      "Employee portals",
      "Workflow tools",
      "Record management",
      "Reporting",
      "API integrations",
    ],
  },
  {
    name: "Data-Driven Businesses",
    tag: "Clarity & Reporting",
    icon: DatabaseIcon,
    accent: "from-ember-300/20 via-ember/10 to-transparent",
    description:
      "Prepare business datasets and present validated metrics through understandable visual interfaces.",
    solutions: [
      "KPI dashboards",
      "Data preparation",
      "Reporting automation",
      "Analytics interfaces",
    ],
  },
];

export default function IndustriesPage() {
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
              Industries We Aim to Serve
            </span>
            <KineticHeadline
              as="h1"
              text="Digital Solutions for"
              accentText="Different Business Needs"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
            />
            <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Every industry has its own workflows, customers, and operational
              challenges. Pixelytics Solutions takes a requirement-first
              approach to developing websites, applications, automation, and
              analytics tools.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Reveal key={industry.name} delay={index * 0.05} direction="up">
                  <SpotlightCard className="group flex h-full flex-col rounded-3xl border border-border-warm bg-white shadow-soft transition-colors hover:border-ember/55 hover:shadow-card">
                    <article className="flex h-full flex-col">
                      <div className="relative overflow-hidden bg-charcoal px-6 py-7 text-warm">
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${industry.accent}`}
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-dots-dark opacity-45"
                          aria-hidden="true"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ember/15 text-ember-400 ring-1 ring-ember/40 transition-colors group-hover:bg-ember group-hover:text-white">
                            <Icon size={23} />
                          </span>
                          <span className="rounded-full border border-white/15 bg-dark-section/90 px-3 py-1 text-[11px] font-semibold text-ember-300">
                            {industry.tag}
                          </span>
                        </div>
                        <h2 className="relative mt-5 font-display text-xl font-bold text-warm">
                          {industry.name}
                        </h2>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-sm leading-relaxed text-neutral-grey">
                            {industry.description}
                          </p>

                          <ul className="mt-5 space-y-2.5 border-t border-border-warm pt-5">
                            {industry.solutions.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 text-sm font-medium text-charcoal"
                              >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/15 text-ember-700">
                                  <CheckIcon size={12} />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 border-t border-border-warm pt-4">
                          <Link
                            href="/contact"
                            className="text-sm font-semibold text-ember-700 transition-colors hover:text-ember"
                          >
                            Discuss a solution for this sector →
                          </Link>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-border-warm bg-warm-secondary p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-neutral-grey sm:text-base">
              <strong className="font-semibold text-charcoal">Note: </strong>
              These are areas we aim to serve, not a claim of established
              clients or specialized industry certifications. The right solution
              depends on your business, data, budget, and technical
              requirements.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Tell Us About Your Business"
        description="Whether you are launching a new venture or streamlining an established operation, let us discuss practical digital tools tailored to your workflow."
        ctaLabel="Tell Us About Your Business"
        ctaHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
