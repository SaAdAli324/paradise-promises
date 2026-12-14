import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleTemplate } from "@/components/sections/formation/blog-article-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllBlogSlugs,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/content/formation/blog-data";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

interface BlogRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Blog — Paradise Formations",
      description: "Saudi business formation and licensing guides.",
      canonicalPath: "/formation/blog",
    });
  }

  return buildPageMetadata({
    title: `${post.title} — Paradise Formations`,
    description: post.summary,
    canonicalPath: `/formation/blog/${post.slug}`,
    openGraphType: "article",
    keywords: [
      post.title,
      post.category,
      "Saudi company formation",
      "MISA license Saudi Arabia",
      "Paradise Formations",
    ],
  });
}

async function BlogArticleContent({ params }: BlogRouteProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const related = getRelatedBlogPosts(post.relatedSlugs);
  const path = `/formation/blog/${post.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Blog", path: "/formation/blog" },
      { name: post.title, path },
    ]),
    buildArticleJsonLd({
      title: post.title,
      description: post.summary,
      authorName: post.authorName,
      path,
    }),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <BlogArticleTemplate post={post} relatedPosts={related} />
    </PageTransition>
  );
}

export default function BlogArticlePage({ params }: BlogRouteProps) {
  return (
    <Suspense fallback={null}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
