import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import {
  BorderBeamFrame,
  KineticHeadline,
  MagneticWrapper,
} from "./MotionPrimitives";

type CtaBannerProps = {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CtaBanner({
  heading,
  description,
  ctaLabel,
  ctaHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-cta-gradient py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-ember/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <BorderBeamFrame
          radiusClass="rounded-3xl"
          durationSeconds={9}
          className="shadow-emberGlow"
          innerClassName="bg-charcoal/85 p-8 backdrop-blur sm:p-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ember/35 bg-ember/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ember-300">
            Pixelytics Solutions
          </span>
          <KineticHeadline
            as="h2"
            text={heading}
            className="mt-5 font-display text-3xl font-bold tracking-tight text-warm sm:text-4xl lg:text-[2.625rem] lg:leading-tight"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <MagneticWrapper>
              <Link
                href={ctaHref}
                className="btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-ember/30 transition-all hover:bg-ember-700 sm:w-auto"
              >
                <span>{ctaLabel}</span>
                <ArrowRightIcon
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </MagneticWrapper>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-warm transition-colors hover:border-ember/60 hover:text-ember-300 sm:w-auto"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </BorderBeamFrame>
      </div>
    </section>
  );
}
