"use client";

import { useEffect, useRef, useState } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [mountExtraSlides, setMountExtraSlides] = useState(false);

  useEffect(() => {
    // Defer extra hero slides so initial load downloads only slide 0 (LCP).
    const timer = window.setTimeout(() => setMountExtraSlides(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          el.dataset.heroPaused = entry.isIntersecting ? "false" : "true";
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleSlides = mountExtraSlides
    ? slides.slice(0, slideClasses.length)
    : slides.slice(0, 1);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-primary-deep"
    >
      {visibleSlides.map((slide, index) => (
        <div
          key={slide.alt}
          className={`${mountExtraSlides ? `pp-hero-slide ${slideClasses[index]}` : ""} absolute inset-0`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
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
