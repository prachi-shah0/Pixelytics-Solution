import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { KineticHeadline } from "@/components/MotionPrimitives";
import { MailIcon, MapPinIcon, ShieldIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact — Discuss Your Project",
  description:
    "Share your website development, custom web application, AI automation, or data analytics requirements with Pixelytics Solutions in Ahmedabad, India.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { num: "01", text: "We review the information you submit." },
  { num: "02", text: "We may contact you to clarify requirements." },
  {
    num: "03",
    text: "If the project is a suitable fit, we discuss scope, timeline, and budget.",
  },
  { num: "04", text: "We share a proposal or next steps where appropriate." },
];

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-16 text-warm sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ember-300">
              Contact Pixelytics Solutions
            </span>
            <KineticHeadline
              as="h1"
              text="Let's Discuss Your"
              accentText="Next Project"
              className="mt-5 font-display text-4xl font-bold tracking-tight text-warm sm:text-5xl lg:text-[3.25rem]"
            />
            <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Have an idea for a website, web application, AI solution, or
              analytics dashboard? Share a few details about your requirements
              so we can understand the project and discuss possible next steps.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:p-9">
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Project Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-neutral-grey">
                  Fields marked with{" "}
                  <span className="font-semibold text-ember">*</span> are
                  required.
                </p>
                <div className="mt-6">
                  <ContactForm initialService={searchParams?.service ?? null} />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-charcoal p-7 text-warm shadow-card sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-ember-400">
                  Clear Process
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-warm">
                  What Happens Next?
                </h2>
                <ol className="mt-6 space-y-4">
                  {nextSteps.map((step) => (
                    <li key={step.num} className="flex items-start gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ember/15 font-mono text-xs font-bold text-ember-300 ring-1 ring-ember/40">
                        {step.num}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-neutral-300">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-border-warm bg-white p-7 shadow-soft sm:p-8">
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Location &amp; Availability
                </h2>
                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember-700">
                      <MapPinIcon size={18} />
                    </span>
                    <div>
                      <p className="font-semibold text-charcoal">
                        {siteConfig.location}
                      </p>
                      <p className="mt-0.5 text-neutral-grey">
                        We can discuss projects remotely with clients in India
                        and other countries.
                      </p>
                    </div>
                  </div>

                  {siteConfig.contactEmail && (
                    <div className="flex items-start gap-3 border-t border-border-warm pt-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember-700">
                        <MailIcon size={18} />
                      </span>
                      <div>
                        <p className="font-semibold text-charcoal">
                          Direct Email
                        </p>
                        <a
                          href={`mailto:${siteConfig.contactEmail}`}
                          className="mt-0.5 block break-all text-ember-700 hover:text-ember"
                        >
                          {siteConfig.contactEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 border-t border-border-warm pt-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warm-secondary text-charcoal">
                      <ShieldIcon size={18} />
                    </span>
                    <div>
                      <p className="font-semibold text-charcoal">
                        Have General Questions First?
                      </p>
                      <p className="mt-0.5 text-neutral-grey">
                        Browse our{" "}
                        <Link
                          href="/faq"
                          className="font-semibold text-ember-700 hover:underline"
                        >
                          Frequently Asked Questions
                        </Link>{" "}
                        for quick answers on timelines, pricing factors, and
                        maintenance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
