import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pixelytics Solutions collects, uses, retains, and protects personal information submitted through our website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-14 text-warm sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-ember/40 bg-ember/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ember-300">
            Legal &amp; Privacy
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-warm sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-300">
            Pixelytics Solutions respects your privacy and aims to handle
            personal information responsibly. This policy explains how
            information may be collected and used when you visit our website or
            contact us.
          </p>
        </div>
      </section>

      <section className="bg-warm py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-9 rounded-3xl border border-border-warm bg-white p-6 text-sm leading-relaxed text-neutral-grey shadow-soft sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                Depending on how you use our website, we may collect information
                you voluntarily provide through our contact and project enquiry
                forms, such as your full name, email address, business or
                organization name, phone number, selected service, project
                description, estimated budget, and preferred timeline.
              </p>
              <p className="mt-2.5">
                Standard server and hosting logs may also record basic technical
                details such as IP address, browser type, and request timestamps
                for security, rate limiting, and troubleshooting.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                2. How We Use Information
              </h2>
              <p className="mt-3">
                Information may be used to respond to enquiries, understand
                project requirements, communicate about requested services,
                maintain website security and functionality, prevent automated
                spam submissions, improve website performance, and meet
                applicable legal obligations.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                3. Sharing of Information
              </h2>
              <p className="mt-3">
                We do not intend to sell personal information. Information may
                be processed by service providers that help operate the website,
                manage email communications, provide hosting, or deliver other
                requested services, strictly as needed for those purposes or
                where required by applicable law.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                4. Cookies and Analytics
              </h2>
              <p className="mt-3">
                By default, this website does not load invasive third-party
                advertising trackers. If cookies, privacy-friendly analytics, or
                embedded third-party tools are configured on the live
                deployment, they may process technical or usage information
                according to their settings and privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                5. Data Retention and Security
              </h2>
              <p className="mt-3">
                We retain information only as long as reasonably necessary for
                the purposes described above—such as responding to your enquiry,
                managing an active project discussion, or fulfilling legal
                obligations. We apply reasonable technical and organizational
                measures (including server-side validation, spam protection, and
                environment-isolated credentials) to help protect submitted
                information, though no internet transmission is completely risk
                free.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                6. Your Choices and Rights
              </h2>
              <p className="mt-3">
                You may request access to, correction of, or deletion of
                personal information you have submitted to us, subject to
                applicable legal and contractual requirements. You may also
                choose not to provide optional fields in our contact form.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                7. Third-Party Services
              </h2>
              <p className="mt-3">
                Our website may link to external websites or rely on third-party
                infrastructure such as hosting providers and email delivery
                services. Those providers operate under their own privacy
                policies and security practices.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                8. Contact
              </h2>
              <p className="mt-3">
                For privacy-related questions or requests, please reach out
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
                through our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-ember-700 hover:underline"
                >
                  Contact page
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-charcoal">
                9. Policy Updates
              </h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time to reflect
                changes in our website implementation, configured services, or
                applicable legal requirements. Updated versions will be posted
                on this page.
              </p>
              <p className="mt-4 rounded-xl border border-border-warm bg-warm-secondary p-4 text-xs text-neutral-grey">
                Note: This policy reflects the website&apos;s current contact
                enquiry workflow and should be reviewed against applicable local
                and international privacy regulations whenever new analytics,
                cookies, or third-party integrations are added.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
