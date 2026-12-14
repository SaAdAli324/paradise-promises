import { FormationReviewCard } from "@/components/sections/formation/formation-review-card";
import { getDepartmentContact } from "@/config/site";
import type { FormationHomeData } from "@/types/formation";

interface FormationTestimonialsSectionProps {
  data: FormationHomeData["testimonials"];
}

export function FormationTestimonialsSection({
  data,
}: FormationTestimonialsSectionProps) {
  const facebookHref =
    getDepartmentContact("formation").socials.find((s) => s.id === "facebook")
      ?.href ?? null;
  const gridColsClass =
    data.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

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

        <div className={`mt-14 grid auto-rows-fr grid-cols-1 gap-7 ${gridColsClass}`}>
          {data.items.map((item, index) => (
            <FormationReviewCard
              key={item.id}
              item={item}
              verifyHref={facebookHref}
              revealDelay={index % 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
