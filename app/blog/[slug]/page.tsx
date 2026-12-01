import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  blogArticles,
  getBlogBySlug,
  getRelatedArticles,
} from "@/lib/blogData";
import { BlogCoverVisual } from "@/components/graphics/BlogCoverVisual";
import { KineticHeadline } from "@/components/MotionPrimitives";
import { ArrowRightIcon, CheckIcon, ClockIcon } from "@/components/Icons";
import CtaBanner from "@/components/CtaBanner";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = getBlogBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
  };
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getBlogBySlug(params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient py-14 text-warm sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-neutral-400"
          >
            <Link href="/" className="transition-colors hover:text-ember-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blog"
              className="transition-colors hover:text-ember-400"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ember-300">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-ember/45 bg-ember/15 px-3 py-1 font-semibold text-ember-300">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-300">
              <ClockIcon size={14} className="text-ember-400" />
              {article.readTime}
            </span>
            <span className="text-neutral-400">
              Pixelytics Solutions · Practical Guide
            </span>
            {article.publishedDate && (
              <span className="text-neutral-400">
                · {article.publishedDate}
              </span>
            )}
          </div>

          <KineticHeadline
            as="h1"
            text={article.title}
            className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-warm sm:text-4xl lg:text-5xl"
          />

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            {article.intro}
          </p>
        </div>
      </section>

      <section className="bg-warm py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-border-warm shadow-card">
            <BlogCoverVisual category={article.category} />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-border-warm bg-white p-6 shadow-soft">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-charcoal">
                    Table of Contents
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block text-neutral-grey transition-colors hover:text-ember-700"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-ember/30 bg-charcoal p-6 text-warm">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ember-300">
                    Related Service
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-warm">
                    {article.relatedService.ctaHeadline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                    {article.relatedService.ctaDescription}
                  </p>
                  <Link
                    href={article.relatedService.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-400 hover:text-ember-300"
                  >
                    <span>{article.relatedService.label}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8">
              <div className="space-y-10 rounded-3xl border border-border-warm bg-white p-6 shadow-soft sm:p-10">
                {article.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <h2 className="font-display text-2xl font-bold text-charcoal">
                      {section.heading}
                    </h2>
                    <div className="mt-3.5 space-y-4">
                      {section.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className="text-base leading-relaxed text-neutral-grey"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5 rounded-2xl border border-border-warm bg-warm p-5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ember/15 text-ember-700">
                              <CheckIcon size={12} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-6">
                  <Link
                    href="/blog"
                    className="text-sm font-semibold text-charcoal transition-colors hover:text-ember-700"
                  >
                    ← Back to All Articles
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember-700"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-16 border-t border-border-warm pt-12">
            <h2 className="font-display text-2xl font-bold text-charcoal">
              Related Guides
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col rounded-2xl border border-border-warm bg-white p-6 shadow-soft transition-colors hover:border-ember/55"
                >
                  <span className="text-xs font-semibold text-ember-700">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-charcoal group-hover:text-ember-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-neutral-grey">
                    {item.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ember-700">
                    Read More <ArrowRightIcon size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading={article.relatedService.ctaHeadline}
        description={article.relatedService.ctaDescription}
        ctaLabel="Discuss Your Project"
        ctaHref="/contact"
        secondaryLabel={article.relatedService.label}
        secondaryHref={article.relatedService.href}
      />
    </>
  );
}
