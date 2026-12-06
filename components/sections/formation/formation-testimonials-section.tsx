import { Star } from "lucide-react";
import { getFormationIcon } from "@/lib/formation-icons";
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
      className="bg-card py-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div
          data-reveal="up"
          className="flex flex-col gap-5 text-start lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="testimonials-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>
          </div>

          {data.intro ? (
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary lg:text-end">
              {data.intro}
            </p>
          ) : null}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-border-strong/60 pt-12 md:grid-cols-3 md:gap-x-0 md:gap-y-12">
          {data.items.map((item, index) => {
            const hasVerifiedRating = item.ratingValue > 0;
            const filledStars = Math.max(0, Math.min(5, item.ratingValue));
            const ProfileIcon = item.icon ? getFormationIcon(item.icon) : null;

            return (
              <figure
                key={item.id}
                data-reveal="up"
                data-reveal-delay={String(index % 3)}
                className={`flex flex-col justify-between text-start ${
                  index > 0 ? "border-t border-border-strong/50 pt-10" : ""
                } ${
                  index >= 3
                    ? "md:border-t md:border-border-strong/50 md:pt-10"
                    : "md:border-t-0 md:pt-0"
                } ${index % 3 !== 0 ? "md:border-s md:ps-10" : ""} ${
                  index % 3 !== 2 ? "md:pe-10" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    {hasVerifiedRating ? (
                      <div
                        className="flex items-center gap-1 text-gold"
                        aria-label={item.ratingLabel}
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-3.5 w-3.5 ${
                              idx < filledStars ? "fill-current" : "opacity-45"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                        {ProfileIcon ? (
                          <ProfileIcon
                            className="h-4 w-4 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{item.ratingLabel}</span>
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-6 font-serif text-xl leading-[1.55] text-primary">
                    {`“${item.quote}”`}
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-border-strong/50 pt-5">
                  <p className="text-sm font-semibold text-primary">
                    {item.clientName}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {item.clientRole}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
