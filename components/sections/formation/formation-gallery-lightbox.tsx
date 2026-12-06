"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import type { FormationGalleryItem } from "@/types/formation-pages";

interface FormationGalleryLightboxProps {
  item: FormationGalleryItem;
  hasMultiple: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

/** Accessible keyboard-navigable lightbox modal for the Formation Gallery. */
export function FormationGalleryLightbox({
  item,
  hasMultiple,
  onPrev,
  onNext,
  onClose,
}: FormationGalleryLightboxProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[var(--z-preview)] flex items-center justify-center bg-seal/88 p-4 sm:p-8"
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft bg-card text-start shadow-[var(--shadow-panel-hover)]">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-text uppercase">
              {item.category}
            </p>
            <h3 className="font-serif text-lg font-semibold text-primary">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {hasMultiple ? (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={onPrev}
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle text-primary hover:bg-subtle"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={onNext}
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle text-primary hover:bg-subtle"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </>
            ) : null}
            <button
              type="button"
              aria-label="Close gallery lightbox"
              onClick={onClose}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border-subtle text-primary hover:bg-subtle"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="relative aspect-[16/10] w-full bg-page">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 896px"
              className="object-contain"
            />
          ) : (
            <PlaceholderFrame label={item.placeholderLabel} aspect="16/9" />
          )}
        </div>
        <p className="border-t border-border-subtle px-5 py-4 text-sm text-ink-secondary">
          {item.caption}
        </p>
      </div>
    </div>
  );
}
