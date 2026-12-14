import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { getDepartmentById } from "@/config/departments";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import type { FormationBlogPost } from "@/types/formation-pages";

interface BlogArticleTemplateProps {
  post: FormationBlogPost;
  relatedPosts: readonly FormationBlogPost[];
}

/** 6-section Blog Article template: Meta, Summary, Body, Author Box, Related, CTA. */
export function BlogArticleTemplate({
  post,
  relatedPosts,
}: BlogArticleTemplateProps) {
  const department = getDepartmentById("formation");
  const finalCta = getFormationInnerFinalCta();

  return (
    <>
      <article className="bg-page">
        <header
          data-surface="dark"
          className="border-b border-border-gold-soft/60 bg-primary py-14 text-on-primary lg:py-24"
        >
          <div className="mx-auto max-w-[1040px] px-5 text-start sm:px-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/formation" },
                { label: "Blog", href: "/formation/blog" },
                { label: post.title },
              ]}
              surface="dark"
            />
            <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold tracking-[0.16em] text-gold-bright uppercase">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>By {post.authorName}</span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>
            <h1 className="mt-4 font-serif text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-on-primary sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-on-primary-secondary sm:text-lg">
              {post.summary}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[1040px] px-5 py-16 text-start sm:px-8 lg:py-24">
          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.8] text-ink-secondary">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="mt-14 flex flex-col items-start gap-5 rounded-[var(--radius-sm)] border border-border-strong/60 border-s-4 border-s-gold bg-card p-7 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
            {post.authorPhoto ? (
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-gold bg-subtle shadow-[var(--shadow-seal)]">
                <Image
                  src={post.authorPhoto}
                  alt={post.authorName}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <DepartmentSeal
                logo={department.logo}
                alt={department.logoAlt}
                logoFit={department.logoFit}
                monogram={department.monogram}
                size="md"
              />
            )}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-text uppercase">
                Author
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-primary">
                {post.authorName}
              </h3>
              <p className="mt-1 text-xs text-ink-secondary">{post.authorRole}</p>
            </div>
          </aside>
        </div>
      </article>

      {relatedPosts.length > 0 ? (
        <section aria-labelledby="related-blog-heading" className="border-t border-border-strong/50 bg-subtle py-16 lg:py-24">
          <div className="mx-auto max-w-[1040px] px-5 text-start sm:px-8">
            <h2 id="related-blog-heading" className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Related guides
            </h2>
            <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/formation/blog/${rel.slug}`}
                  prefetch={false}
                  className="group flex flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary hover:bg-primary"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-gold-text uppercase group-hover:text-gold-bright">
                      {rel.category} · {rel.readingTime}
                    </p>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-primary group-hover:text-on-primary">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary group-hover:text-on-primary-secondary">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase group-hover:text-gold-bright">
                    Read article <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FormationFinalCtaSection data={finalCta} />
    </>
  );
}
