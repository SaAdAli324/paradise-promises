import { Accordion } from "@/components/ui/accordion";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { FaqItem } from "@/types/formation";

interface FormationFaqBandProps {
  headingId?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items: readonly FaqItem[];
  surface?: "card" | "subtle";
}

/** Reusable FAQ accordion band with optional warm limestone wave corners. */
export function FormationFaqBand({
  headingId = "page-faq-heading",
  eyebrow = "Frequently Asked Questions",
  heading = "Key answers before you proceed",
  intro,
  items,
  surface = "subtle",
}: FormationFaqBandProps) {
  const isSubtle = surface === "subtle";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative overflow-clip border-t border-border-strong/50 py-20 lg:py-28 ${
        isSubtle ? "bg-subtle" : "bg-card"
      }`}
    >
      {isSubtle ? (
        <>
          <CornerDotWave position="top-start" />
          <CornerDotWave position="bottom-end" />
        </>
      ) : null}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <FormationSectionHeader
              id={headingId}
              eyebrow={eyebrow}
              heading={heading}
              intro={intro}
            />
          </div>
          <div data-reveal="up" data-reveal-delay="1" className="lg:col-span-7">
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
