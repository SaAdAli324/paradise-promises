import { Star } from "lucide-react";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import type { FormationHomeData } from "@/types/formation";

interface FormationTestimonialsSectionProps {
  data: FormationHomeData["testimonials"];
}

export function FormationTestimonialsSection({
  data,
}: FormationTestimonialsSectionProps) {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-3 text-start lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
            {data.label}
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl"
          >
            {data.heading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-secondary lg:text-end">
          {data.intro}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {data.items.map((item, index) => {
          const isFeatured = index === 0;

          return (
            <figure
              key={item.id}
              data-surface={isFeatured ? "dark" : undefined}
              className={`flex flex-col justify-between rounded-[var(--radius-lg)] border p-7 text-start ${
                isFeatured
                  ? "border-border-gold-ring bg-primary text-on-primary shadow-[var(--shadow-panel)]"
                  : "border-border-subtle bg-card text-ink shadow-[var(--shadow-card)]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex flex-col gap-1.5"
                    aria-label={item.ratingLabel}
                  >
                    <div
                      className={`flex items-center gap-0.5 ${
                        isFeatured ? "text-gold-bright" : "text-gold"
                      }`}
                    >
                      {Array.from({ length: item.ratingValue }).map(
                        (_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        )
                      )}
                    </div>
                    <span
                      className={`font-mono text-[11px] ${
                        isFeatured ? "text-on-primary-muted" : "text-ink-muted"
                      }`}
                    >
                      {item.ratingLabel}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`font-serif text-5xl leading-none ${
                      isFeatured ? "text-gold/55" : "text-gold/45"
                    }`}
                  >
                    “
                  </span>
                </div>

                <blockquote
                  className={`mt-5 font-serif text-lg leading-relaxed ${
                    isFeatured ? "text-on-primary" : "text-ink"
                  }`}
                >
                  {item.quote}
                </blockquote>
              </div>

              <figcaption
                className={`mt-7 flex items-center gap-3.5 border-t pt-5 ${
                  isFeatured ? "border-border-gold-soft" : "border-border-subtle"
                }`}
              >
                <div className="w-12 shrink-0">
                  <PlaceholderFrame
                    label={item.photoLabel}
                    aspect="square"
                    tone={isFeatured ? "dark" : "light"}
                    className="rounded-full px-1 text-[9px]"
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold ${
                      isFeatured ? "text-gold-bright" : "text-primary"
                    }`}
                  >
                    {item.clientName}
                  </p>
                  <p
                    className={`text-xs ${
                      isFeatured ? "text-on-primary-secondary" : "text-ink-muted"
                    }`}
                  >
                    {item.clientRole}
                  </p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
