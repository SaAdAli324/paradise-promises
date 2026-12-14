import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { FormationBlogBrowser } from "@/components/sections/formation/formation-blog-browser";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  blogCategories,
  blogIndexHeroData,
  getAllBlogPosts,
} from "@/content/formation/blog-data";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saudi Company Formation Guides & MISA Blog — Paradise Formations",
  description:
    "Practical guides on Saudi MISA investment licensing, LLC vs. foreign branch structure, document attestation from Pakistan and abroad, and ZATCA/Qiwa/GOSI compliance.",
  canonicalPath: "/formation/blog",
  keywords: [
    "Saudi company formation guide",
    "MISA license requirements guide",
    "Saudi LLC vs foreign branch",
    "Saudi document attestation Pakistan",
    "ZATCA Qiwa GOSI registration guide",
  ],
});

export default function FormationBlogIndexPage() {
  const posts = getAllBlogPosts();
  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const finalCta = getFormationInnerFinalCta();

  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Blog", path: "/formation/blog" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJson }}
      />
      <FormationPageHero
        hero={blogIndexHeroData}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Blog" },
        ]}
      />

      {featuredPost ? (
        <section aria-labelledby="featured-guide-heading" className="bg-card py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
            <Link
              href={`/formation/blog/${featuredPost.slug}`}
              prefetch={false}
              className="group grid grid-cols-1 items-center gap-8 rounded-[var(--radius-sm)] border border-primary bg-primary p-8 text-start text-on-primary shadow-[var(--shadow-panel)] transition-colors hover:bg-primary-hover lg:grid-cols-12 lg:p-12"
            >
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.16em] text-gold-bright uppercase">
                  <span>Featured Guide</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredPost.readingTime}
                  </span>
                </div>
                <h2
                  id="featured-guide-heading"
                  className="mt-4 font-serif text-3xl font-semibold text-on-primary sm:text-4xl"
                >
                  {featuredPost.title}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-on-primary-secondary">
                  {featuredPost.summary}
                </p>
              </div>
              <div className="flex lg:col-span-3 lg:justify-end">
                <span className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-xs)] bg-gold px-6 py-3 text-xs font-semibold tracking-[0.15em] text-primary-deep uppercase transition-colors group-hover:bg-gold-bright">
                  <span>Read featured guide</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      <FormationBlogBrowser categories={blogCategories} posts={posts} />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
