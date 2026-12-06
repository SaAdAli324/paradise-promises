"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FormationBlogPost } from "@/types/formation-pages";

interface FormationBlogBrowserProps {
  categories: readonly string[];
  posts: readonly FormationBlogPost[];
}

const POSTS_PER_PAGE = 3;

/** Category filter and paginated article grid for the Formation Blog index. */
export function FormationBlogBrowser({
  categories,
  posts,
}: FormationBlogBrowserProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? "All");
  const [page, setPage] = useState(1);

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <section aria-labelledby="blog-index-grid-heading" className="bg-subtle border-y border-border-strong/50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-start">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
              Editorial Library
            </p>
            <h2 id="blog-index-grid-heading" className="mt-3 font-serif text-3xl font-semibold text-primary sm:text-4xl">
              Articles and setup guides
            </h2>
          </div>

          <div role="group" aria-label="Blog category filter" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveCategory(category);
                    setPage(1);
                  }}
                  className={`min-h-10 rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                    selected
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-card text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-7 md:grid-cols-3">
          {pagePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/formation/blog/${post.slug}`}
              prefetch={false}
              className="group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-card)] transition-colors hover:border-primary hover:bg-primary"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span className="text-gold-text group-hover:text-gold-bright">
                    {post.category}
                  </span>
                  <span className="text-ink-muted group-hover:text-on-primary-muted">
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl leading-snug font-semibold text-primary group-hover:text-on-primary">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary group-hover:text-on-primary-secondary">
                  {post.summary}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-4 text-xs font-semibold tracking-[0.14em] uppercase group-hover:border-border-white-soft/30">
                <span className="text-primary group-hover:text-gold-bright">
                  Read guide
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-gold-bright" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 ? (
          <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="min-h-10 rounded-[var(--radius-xs)] border border-border-strong bg-card px-4 text-xs font-semibold text-primary uppercase disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const target = idx + 1;
              return (
                <button
                  key={target}
                  type="button"
                  aria-current={target === safePage ? "page" : undefined}
                  onClick={() => setPage(target)}
                  className={`min-h-10 min-w-10 rounded-[var(--radius-xs)] border text-xs font-semibold ${
                    target === safePage
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-card text-primary hover:bg-page"
                  }`}
                >
                  {target}
                </button>
              );
            })}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="min-h-10 rounded-[var(--radius-xs)] border border-border-strong bg-card px-4 text-xs font-semibold text-primary uppercase disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
