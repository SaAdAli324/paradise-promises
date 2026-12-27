import type { StaticImageData } from "next/image";
import { Accordion } from "@/components/ui/accordion";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import type { FaqItem } from "@/types/common";

interface TravelFaqBandProps {
  id?: string;
  headingId?: string;
  eyebrow: string;
  heading: string;
  summary: string;
  items: readonly FaqItem[];
  image: StaticImageData;
  imageAlt: string;
  surface?: "card" | "page" | "sage";
}

const SURFACE_CLASSES = {
  card: "bg-card",
  page: "border-t border-border-gold-soft bg-page",
  sage: "border-t border-border-primary-subtle bg-primary-tint",
} as const;

/** Full-width 4/8 FAQ band with framed photography and dual-column desktop sticky scrolling so whichever side is shorter glides cleanly to section end. */
export function TravelFaqBand({
  id,
  headingId = "travel-faq-band-heading",
  eyebrow,
  heading,
  summary,
  items,
  image,
  imageAlt,
  surface = "card",
}: TravelFaqBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-16 lg:py-24 ${SURFACE_CLASSES[surface]}`}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div
          className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
          data-reveal="up"
        >
          <div className="flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
              {eyebrow}
            </span>
          </div>
          <h2
            id={headingId}
            className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {summary}
          </p>
          <EditorialMediaFrame
            image={image}
            alt={imageAlt}
            placeholderLabel={heading}
            aspect="4/3"
            sizes="(max-width: 1023px) 100vw, 33vw"
            className="mt-6"
          />
        </div>

        <div
          className="lg:sticky lg:top-28 lg:col-span-8 lg:self-start"
          data-reveal="up"
          data-reveal-delay="1"
        >
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
