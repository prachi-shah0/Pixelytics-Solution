import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of the Pixelytics Solutions website and general principles for project engagements.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-14 text-warm sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ember-300">
            Legal &amp; Terms
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-warm sm:text-4xl lg:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            Please review these terms carefully before using the Pixelytics
            Solutions website or initiating a project enquiry.
          </p>
        </div>
      </section>

      <section className="bg-warm py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-9 rounded-3xl border border-border-warm bg-white p-6 text-sm leading-relaxed text-neutral-grey shadow-soft sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                1. Website Information
              </h2>
              <p className="mt-3">
                The information on this website is provided for general
                informational purposes. Service descriptions, resource articles,
                and concept demonstrations do not automatically constitute a
                binding offer or guarantee of a particular outcome.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                2. Project Engagements
              </h2>
              <p className="mt-3">
                Specific services, deliverables, timelines, revision limits,
                support arrangements, and responsibilities will be defined in a
                separate proposal, statement of work, or written agreement where
                applicable. Work begins only after mutual agreement on scope and
                terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                3. Pricing and Payments
              </h2>
              <p className="mt-3">
                Pricing depends on project scope, complexity, integrations, and
                delivery requirements. Any quotation or written agreement will
                specify applicable fees, currency, invoicing terms, and the
                payment schedule.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                4. Client Responsibilities
              </h2>
              <p className="mt-3">
                Clients are responsible for providing accurate requirements,
                authorized content and materials, timely feedback, and necessary
                account or system access required to complete agreed milestones.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                5. Intellectual Property
              </h2>
              <p className="mt-3">
                Ownership and licensing of project deliverables, source code,
                open-source or third-party components, and client-provided
                materials will be determined by the applicable project agreement
                and relevant law. All original website content and design assets
                on this site remain the property of Pixelytics Solutions unless
                otherwise stated.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                6. Third-Party Services
              </h2>
              <p className="mt-3">
                Websites, web applications, AI workflows, and analytics setups
                may rely on third-party hosting platforms, APIs, language model
                providers, or external software. Availability, pricing changes,
                and terms of those third-party services are governed by their
                respective providers.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                7. Limitation of Expectations
              </h2>
              <p className="mt-3">
                We aim to deliver work according to the agreed scope, but do not
                guarantee specific search rankings, sales, business growth, or
                AI accuracy unless a clearly defined commitment is expressly
                agreed in writing and is legally permissible.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                8. Acceptable Use
              </h2>
              <p className="mt-3">
                You agree not to misuse this website, submit automated spam
                through our forms, attempt unauthorized access to underlying
                systems, or use our services for unlawful activities.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                9. Changes to These Terms
              </h2>
              <p className="mt-3">
                Pixelytics Solutions may update these Terms of Service
                periodically. Continued use of the website after updates are
                posted constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                10. Contact
              </h2>
              <p className="mt-3">
                If you have questions regarding these Terms of Service, please
                contact us
                {siteConfig.contactEmail ? (
                  <>
                    {" "}
                    at{" "}
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="font-semibold text-ember-700 hover:underline"
                    >
                      {siteConfig.contactEmail}
                    </a>{" "}
                    or
                  </>
                ) : null}{" "}
                via our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-ember-700 hover:underline"
                >
                  Contact page
                </Link>
                .
              </p>
              <p className="mt-4 rounded-xl border border-border-warm bg-warm-secondary p-4 text-xs text-neutral-grey">
                Note: These terms provide a clear baseline structure and should
                be customized and reviewed by legal counsel before commercial
                use.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
