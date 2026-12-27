import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { TravelClientReview } from "@/content/travel/travel-reviews-data";
import type { TravelHomeData } from "@/types/travel";

interface TravelReviewsSectionProps {
  data: TravelHomeData["reviewsChapter"];
  reviews: readonly TravelClientReview[];
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TravelReviewsSection({ data, reviews }: TravelReviewsSectionProps) {
  return (
    <section
      id="chapter-reviews"
      aria-labelledby="travel-reviews-heading"
      className="bg-subtle py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div data-reveal="up" className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                {data.chapterLabel}
              </span>
            </div>
            <h2
              id="travel-reviews-heading"
              className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {data.summary}
            </p>
          </div>

          <Link
            href={data.allReviewsHref}
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:text-gold-text"
          >
            <span>{data.allReviewsLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => {
            const featured = index === 1;
            return (
              <article
                key={review.id}
                data-surface={featured ? "dark" : undefined}
                data-reveal="up"
                data-reveal-delay={String((index % 3) + 1)}
                className={`flex flex-col justify-between rounded-[var(--radius-md)] border-t-[3px] border-t-gold p-7 ${
                  featured
                    ? "bg-primary text-on-primary shadow-[var(--shadow-panel)]"
                    : "bg-card text-ink shadow-[var(--shadow-card)]"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Star
                      className={`h-4 w-4 ${
                        featured
                          ? "fill-gold-bright text-gold-bright"
                          : "fill-gold text-gold"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-[11px] tracking-[0.12em] uppercase ${
                        featured ? "text-gold-bright" : "text-gold-text"
                      }`}
                    >
                      {review.ratingLabel}
                    </span>
                  </div>
                  <blockquote
                    className={`mt-4 font-serif text-lg leading-relaxed italic ${
                      featured ? "text-on-primary" : "text-ink"
                    }`}
                  >
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <footer
                  className={`mt-6 flex items-center gap-3 border-t pt-4 ${
                    featured ? "border-gold/30" : "border-border-gold-soft"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-sm font-semibold ${
                      featured
                        ? "bg-gold text-primary-deep"
                        : "bg-primary-tint text-primary"
                    }`}
                  >
                    {getInitials(review.clientName)}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        featured ? "text-on-primary" : "text-ink"
                      }`}
                    >
                      {review.clientName}
                    </p>
                    <p
                      className={`text-xs ${
                        featured ? "text-on-primary-secondary" : "text-ink-secondary"
                      }`}
                    >
                      {review.clientRole}
                    </p>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
