"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  blogArticles,
  blogCategories,
  type BlogCategory,
} from "@/lib/blogData";
import { BlogCoverVisual } from "./graphics/BlogCoverVisual";
import { SpotlightCard } from "./MotionPrimitives";
import { ArrowRightIcon, ClockIcon, SearchIcon } from "./Icons";

export default function BlogDirectory() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogCategory
  >("All");

  const featured = useMemo(
    () => blogArticles.find((a) => a.featured) || blogArticles[0],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogArticles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  const showFeaturedBanner =
    selectedCategory === "All" && query.trim() === "";

  const listArticles = showFeaturedBanner
    ? filtered.filter((a) => a.slug !== featured.slug)
    : filtered;

  return (
    <div>
      {/* Search and Morphing Category Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border-warm bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <SearchIcon
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides on websites, AI, analytics, APIs..."
            aria-label="Search articles"
            className="w-full rounded-xl border border-border-warm bg-warm py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-neutral-400 focus:border-ember focus:bg-white focus:outline-none focus:ring-2 focus:ring-ember/20"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter articles by category"
        >
          {(["All", ...blogCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-border-warm bg-warm text-neutral-grey hover:border-ember/50 hover:text-charcoal"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blog-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-charcoal ring-1 ring-ember/60"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Article */}
      {showFeaturedBanner && (
        <article className="mt-10 overflow-hidden rounded-3xl border border-border-warm bg-white shadow-card">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full">
                <BlogCoverVisual category={featured.category} />
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-ember/15 px-3 py-1 text-xs font-semibold text-ember-700">
                  Featured Guide
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-grey">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-grey">
                  <ClockIcon size={13} />
                  {featured.readTime}
                </span>
                {featured.publishedDate && (
                  <span className="text-xs text-neutral-grey">
                    · {featured.publishedDate}
                  </span>
                )}
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="transition-colors hover:text-ember-700"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-grey sm:text-base">
                {featured.excerpt}
              </p>
              <div className="mt-6">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember-700"
                >
                  <span>Read More</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Articles Grid */}
      {listArticles.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border-warm bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-charcoal">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-neutral-grey">
            Try clearing your search term or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-5 rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-warm transition-colors hover:bg-ember hover:text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listArticles.map((article) => (
            <SpotlightCard
              key={article.slug}
              className="group flex flex-col rounded-2xl border border-border-warm bg-white shadow-soft transition-colors hover:border-ember/55 hover:shadow-card"
            >
              <article className="flex h-full flex-col">
                <Link href={`/blog/${article.slug}`} className="block">
                  <BlogCoverVisual category={article.category} compact />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-ember/10 px-2.5 py-1 font-semibold text-ember-700">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-neutral-grey">
                      <ClockIcon size={13} />
                      {article.readTime}
                    </span>
                  </div>

                  {article.publishedDate && (
                    <p className="mt-2 text-xs text-neutral-grey">
                      Published {article.publishedDate}
                    </p>
                  )}

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-ember-700">
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-grey">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 border-t border-border-warm pt-4">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-700 transition-colors group-hover:text-ember"
                    >
                      <span>Read More</span>
                      <ArrowRightIcon
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
