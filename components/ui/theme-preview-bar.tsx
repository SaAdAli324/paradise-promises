"use client";

// Client design-review control — defaults to Recommended (Royal Emerald + Playfair & Jakarta + Palm & Plane).
import { useState } from "react";
import dynamic from "next/dynamic";
import { PreviewSection } from "@/components/ui/preview-section";

const LoaderPreviewOverlay = dynamic(() =>
  import("@/components/ui/loader-preview-overlay").then(
    (mod) => mod.LoaderPreviewOverlay
  )
);
import {
  backgroundOptions,
  defaultBackgroundId,
  type BackgroundModeId,
} from "@/config/backgrounds";
import {
  defaultFontPairingId,
  fontPairingOptions,
  type FontPairingId,
} from "@/config/fonts";
import {
  defaultPaletteId,
  paletteOptions,
  type PaletteId,
} from "@/config/palettes";
import { usePreviewPreference } from "@/lib/preview-preferences";

function isValidPaletteId(value: string | null): value is PaletteId {
  return paletteOptions.some((option) => option.id === value);
}

function isValidFontId(value: string | null): value is FontPairingId {
  return fontPairingOptions.some((option) => option.id === value);
}

function isValidBackgroundId(value: string | null): value is BackgroundModeId {
  return backgroundOptions.some((option) => option.id === value);
}

function chipClasses(isSelected: boolean): string {
  return `inline-flex min-h-8 items-center gap-2 rounded-[var(--radius-sm)] border px-2.5 py-1 text-start text-xs font-semibold transition-colors ${
    isSelected
      ? "border-primary bg-primary text-on-primary"
      : "border-border-subtle bg-page text-ink hover:border-border-strong hover:bg-subtle"
  }`;
}

export function ThemePreviewBar() {
  const [activePalette, setActivePalette] = usePreviewPreference<PaletteId>({
    storageKey: "pp-theme-preview-v3",
    eventName: "pp-palette-change",
    attributeName: "data-palette",
    defaultValue: defaultPaletteId,
    isValid: isValidPaletteId,
  });

  const [activeFont, setActiveFont] = usePreviewPreference<FontPairingId>({
    storageKey: "pp-font-preview-v4",
    eventName: "pp-font-change",
    attributeName: "data-font",
    defaultValue: defaultFontPairingId,
    isValid: isValidFontId,
  });

  const [activeBg, setActiveBg] = usePreviewPreference<BackgroundModeId>({
    storageKey: "pp-bg-preview-v3",
    eventName: "pp-bg-change",
    attributeName: "data-gateway-bg",
    defaultValue: defaultBackgroundId,
    isValid: isValidBackgroundId,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [showLoaderPreview, setShowLoaderPreview] = useState(false);

  const isUsingRecommended =
    activePalette === defaultPaletteId &&
    activeFont === defaultFontPairingId &&
    activeBg === defaultBackgroundId;

  function handleResetRecommended() {
    setActivePalette(defaultPaletteId);
    setActiveFont(defaultFontPairingId);
    setActiveBg(defaultBackgroundId);
  }

  if (showLoaderPreview) {
    return (
      <LoaderPreviewOverlay onClose={() => setShowLoaderPreview(false)} />
    );
  }

  if (!isOpen) {
    return (
      <div className="fixed end-4 bottom-4 z-[var(--z-preview)]">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-10 items-center gap-2.5 rounded-[var(--radius-pill)] border border-gold bg-primary px-4 py-2 text-xs font-semibold text-on-primary shadow-[var(--shadow-panel)] transition-colors hover:bg-primary-hover"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gold-bright"
          />
          <span>
            Design Options
            {isUsingRecommended ? " · Default Recommended" : ""}
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Design preview options"
      className="fixed end-4 bottom-4 z-[var(--z-preview)] max-w-[calc(100vw-2rem)] rounded-[var(--radius-md)] border border-border-strong bg-card p-4 shadow-[var(--shadow-panel)] sm:max-w-lg"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-2.5">
        <div className="text-start">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
            Design Preview Options
          </p>
          <p className="mt-1 text-xs leading-snug text-ink-secondary">
            The pre-selected combination is our recommended default — feel free
            to explore other options below.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {!isUsingRecommended ? (
            <button
              type="button"
              onClick={handleResetRecommended}
              className="rounded-[var(--radius-xs)] border border-border-gold-soft bg-gold-tint px-2 py-0.5 text-[11px] font-semibold text-gold-text transition-colors hover:border-gold"
            >
              Reset Default
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setShowLoaderPreview(true)}
            className="rounded-[var(--radius-xs)] border border-border-subtle px-2 py-0.5 text-[11px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-tint"
          >
            Preview Loader
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-[var(--radius-xs)] px-2 py-0.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            Close
          </button>
        </div>
      </div>

      <PreviewSection title="Color Palette">
        {paletteOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === activePalette}
            title={option.subtitle}
            onClick={() => setActivePalette(option.id)}
            className={chipClasses(option.id === activePalette)}
          >
            <span
              aria-hidden="true"
              className="flex shrink-0 items-center -space-x-1"
            >
              <span
                className={`h-3 w-3 rounded-full border border-border-white-soft ${option.headerSwatchClass}`}
              />
              <span
                className={`h-3 w-3 rounded-full border border-border-white-soft ${option.accentSwatchClass}`}
              />
            </span>
            <span>
              {option.label}
              {option.recommended ? " (Recommended)" : ""}
            </span>
          </button>
        ))}
      </PreviewSection>

      <PreviewSection title="Background" withTopBorder>
        {backgroundOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === activeBg}
            title={option.subtitle}
            onClick={() => setActiveBg(option.id)}
            className={chipClasses(option.id === activeBg)}
          >
            <span
              aria-hidden="true"
              className={`h-3 w-3 rounded-full border border-border-strong ${option.swatchClass}`}
            />
            <span>
              {option.label}
              {option.recommended ? " (Recommended)" : ""}
            </span>
          </button>
        ))}
      </PreviewSection>

      <PreviewSection title="Font Pairing" withTopBorder>
        {fontPairingOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === activeFont}
            title={option.subtitle}
            onClick={() => setActiveFont(option.id)}
            className={chipClasses(option.id === activeFont)}
          >
            <span>
              {option.label}
              {option.recommended ? " (Recommended)" : ""}
            </span>
          </button>
        ))}
      </PreviewSection>
    </aside>
  );
}
