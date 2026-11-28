import { Image as ImageIcon } from "lucide-react";

export type PlaceholderAspect = "4/3" | "4/5" | "16/9" | "square" | "logo";

interface PlaceholderFrameProps {
  label: string;
  aspect?: PlaceholderAspect;
  tone?: "light" | "dark";
  className?: string;
}

const aspectClasses: Record<PlaceholderAspect, string> = {
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  square: "aspect-square",
  logo: "h-14",
};

export function PlaceholderFrame({
  label,
  aspect = "4/3",
  tone = "light",
  className = "",
}: PlaceholderFrameProps) {
  const isDark = tone === "dark";
  const isLogo = aspect === "logo";
  const isCompact = aspect === "square" || isLogo;

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[var(--radius-md)] border px-4 text-center ${
        aspectClasses[aspect]
      } ${
        isDark
          ? "pp-placeholder-dark border-border-gold-soft bg-primary-deep/70 text-on-primary-secondary"
          : "pp-placeholder-light border-border-strong bg-subtle text-ink-secondary"
      } ${className}`}
    >
      {!isCompact ? (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute start-3 top-3 h-4 w-4 border-s border-t ${
              isDark ? "border-gold/70" : "border-gold-text/50"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute end-3 top-3 h-4 w-4 border-e border-t ${
              isDark ? "border-gold/70" : "border-gold-text/50"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute start-3 bottom-3 h-4 w-4 border-s border-b ${
              isDark ? "border-gold/70" : "border-gold-text/50"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute end-3 bottom-3 h-4 w-4 border-e border-b ${
              isDark ? "border-gold/70" : "border-gold-text/50"
            }`}
          />
        </>
      ) : null}

      {!isLogo ? (
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 items-center justify-center rounded-full border ${
            isDark
              ? "border-border-gold-ring bg-primary/80 text-gold-bright"
              : "border-border-gold-soft bg-card text-gold-text shadow-[var(--shadow-card)]"
          }`}
        >
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : null}

      <span
        className={`font-mono font-medium ${
          isLogo
            ? "text-[11px] tracking-[0.12em] uppercase"
            : "max-w-[26ch] text-xs leading-relaxed"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
