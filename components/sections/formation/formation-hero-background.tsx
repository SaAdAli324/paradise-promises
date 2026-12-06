import Image from "next/image";
import type { HeroSlide } from "@/types/formation";

interface FormationHeroBackgroundProps {
  slides: readonly HeroSlide[];
}

const slideClasses = [
  "pp-hero-slide-0",
  "pp-hero-slide-1",
  "pp-hero-slide-2",
  "pp-hero-slide-3",
] as const;

export function FormationHeroBackground({
  slides,
}: FormationHeroBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-primary-deep"
    >
      {slides.slice(0, slideClasses.length).map((slide, index) => (
        <div
          key={slide.alt}
          className={`pp-hero-slide ${slideClasses[index]} absolute inset-0`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            priority={index === 0}
            className="object-cover object-center"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-seal/50 lg:hidden" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-seal/68 from-0% via-seal/32 via-46% to-transparent to-72% lg:block rtl:bg-linear-to-l" />
      <div className="absolute inset-0 hidden bg-linear-to-t from-seal/70 from-0% via-seal/25 via-24% to-transparent to-44% lg:block" />
    </div>
  );
}
