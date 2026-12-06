"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FormationGalleryLightbox } from "@/components/sections/formation/formation-gallery-lightbox";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import type { FormationGalleryItem } from "@/types/formation-pages";

interface FormationGalleryBrowserProps {
  categories: readonly string[];
  items: readonly FormationGalleryItem[];
}

/** Category-filtered gallery grid delegating lightbox display to FormationGalleryLightbox. */
export function FormationGalleryBrowser({
  categories,
  items,
}: FormationGalleryBrowserProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0] ?? "All");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);
  const lightboxIndex = visibleItems.findIndex((item) => item.id === lightboxId);
  const activeItem = lightboxIndex >= 0 ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxId(null);
      } else if (event.key === "ArrowRight" && visibleItems.length > 1) {
        const next = visibleItems[(lightboxIndex + 1) % visibleItems.length];
        if (next) setLightboxId(next.id);
      } else if (event.key === "ArrowLeft" && visibleItems.length > 1) {
        const prev =
          visibleItems[
            (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
          ];
        if (prev) setLightboxId(prev.id);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, lightboxIndex, visibleItems]);

  return (
    <section aria-labelledby="gallery-grid-heading" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-start">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
              Visual Overview
            </p>
            <h2 id="gallery-grid-heading" className="mt-3 font-serif text-3xl font-semibold text-primary sm:text-4xl">
              Explore by category
            </h2>
          </div>

          <div role="group" aria-label="Gallery category filter" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxId(null);
                  }}
                  className={`min-h-10 rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                    selected
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-page text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxId(item.id)}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-border-strong/60 bg-page text-start shadow-[var(--shadow-card)] transition-[transform,border-color] hover:-translate-y-0.5 hover:border-gold"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <PlaceholderFrame label={item.placeholderLabel} aspect="4/3" />
                )}
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-text uppercase">
                  {item.category}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem ? (
        <FormationGalleryLightbox
          item={activeItem}
          hasMultiple={visibleItems.length > 1}
          onPrev={() => {
            const prev = visibleItems[(lightboxIndex - 1 + visibleItems.length) % visibleItems.length];
            if (prev) setLightboxId(prev.id);
          }}
          onNext={() => {
            const next = visibleItems[(lightboxIndex + 1) % visibleItems.length];
            if (next) setLightboxId(next.id);
          }}
          onClose={() => setLightboxId(null)}
        />
      ) : null}
    </section>
  );
}
