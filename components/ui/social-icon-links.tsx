import type { SocialLinkItem } from "@/config/site";

const socialGlyphs: Record<SocialLinkItem["id"], string> = {
  linkedin: "in",
  instagram: "IG",
  x: "X",
  facebook: "f",
};

interface SocialIconLinksProps {
  items: readonly SocialLinkItem[];
  tone?: "dark" | "footer";
}

export function SocialIconLinks({
  items,
  tone = "dark",
}: SocialIconLinksProps) {
  const baseClass =
    tone === "footer"
      ? "border-footer-border text-footer-text hover:border-gold hover:text-footer-link-hover"
      : "border-border-gold-soft text-on-primary-secondary hover:border-gold-bright hover:text-gold-bright";

  return (
    <ul className="flex items-center gap-1.5" aria-label="Social links">
      {items.map((item) => {
        const glyph = socialGlyphs[item.id];
        if (!item.href) {
          return (
            <li key={item.id}>
              <span
                title={`${item.label} [TODO: URL]`}
                aria-label={`${item.label} link pending`}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] border font-mono text-[10px] font-semibold uppercase opacity-80 ${baseClass}`}
              >
                {glyph}
              </span>
            </li>
          );
        }

        return (
          <li key={item.id}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] border font-mono text-[10px] font-semibold uppercase transition-colors ${baseClass}`}
            >
              {glyph}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
