import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { MailIcon, MapPinIcon } from "./Icons";
import { mainNavItems, serviceNavItems, siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 text-sm font-medium text-ember-300">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Pixelytics Solutions helps businesses grow through website
              development, custom web applications, AI solutions, and data
              analytics.
            </p>
            <p className="mt-5 text-xs font-medium uppercase tracking-wider text-neutral-500">
              Web Development &nbsp;|&nbsp; AI Solutions &nbsp;|&nbsp; Data Analytics
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-warm">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 transition-colors hover:text-ember-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/faq"
                  className="text-neutral-400 transition-colors hover:text-ember-400"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-warm">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceNavItems.map((svc) => (
                <li key={svc.href}>
                  <Link
                    href={svc.href}
                    className="text-neutral-400 transition-colors hover:text-ember-400"
                  >
                    {svc.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-warm">
              Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5 text-neutral-400">
                <MapPinIcon size={17} className="mt-0.5 shrink-0 text-ember" />
                <span>{siteConfig.location}</span>
              </li>
              {siteConfig.contactEmail ? (
                <li className="flex items-start gap-2.5">
                  <MailIcon size={17} className="mt-0.5 shrink-0 text-ember" />
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="break-all text-neutral-300 transition-colors hover:text-ember-400"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </li>
              ) : (
                <li className="flex items-start gap-2.5">
                  <MailIcon size={17} className="mt-0.5 shrink-0 text-ember" />
                  <Link
                    href="/contact"
                    className="text-neutral-300 transition-colors hover:text-ember-400"
                  >
                    Send an enquiry via Contact Form
                  </Link>
                </li>
              )}
            </ul>

            <p className="mt-4 text-xs leading-relaxed text-neutral-500">
              Available for remote project discussions across India and
              international markets.
            </p>

            {siteConfig.socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-dark-section px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-ember/60 hover:text-ember-400"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-400 sm:flex-row">
          <p>© 2026 Pixelytics Solutions. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-ember-400"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-neutral-600">
              |
            </span>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-ember-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
