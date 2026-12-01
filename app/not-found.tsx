import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-28 text-warm sm:py-36">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-flex rounded-full border border-ember/40 bg-ember/15 px-3.5 py-1 font-mono text-xs font-semibold text-ember-300">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold text-warm sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base text-neutral-300">
          The page you are looking for may have moved or the URL may be
          incorrect. You can return to the homepage or explore our services.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-ember px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember-700"
          >
            <span>Return Home</span>
            <ArrowRightIcon size={15} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-warm transition-colors hover:border-ember/60 hover:text-ember-300"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
