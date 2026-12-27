import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import type { TravelHomeData } from "@/types/travel";

interface TravelFaqSectionProps {
  data: TravelHomeData["faqChapter"];
}

export function TravelFaqSection({ data }: TravelFaqSectionProps) {
  return (
    <TravelFaqBand
      id="travel-faq"
      headingId="travel-faq-heading"
      eyebrow={data.chapterLabel}
      heading={data.heading}
      summary={data.summary}
      items={data.items}
      image={archMadinahCourtyard}
      imageAlt="Sunlit Madinah courtyard framed by warm Arabian limestone arches and palms"
      surface="card"
    />
  );
}
