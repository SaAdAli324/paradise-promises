import { BrandIcon } from "@/components/ui/brand-icon";
import type { SocialLinkItem } from "@/config/site";

interface SocialIconLinksProps {
  items: readonly SocialLinkItem[];
  tone?: "dark" | "footer" | "light";
}

const TONE_CLASSES: Record<NonNullable<SocialIconLinksProps["tone"]>, string> = {
  dark: "border-border-gold-soft text-on-primary-secondary hover:border-gold-bright hover:text-gold-bright",
  footer:
    "border-footer-border text-footer-text hover:border-gold hover:text-footer-link-hover",
  light:
    "border-border-strong text-primary hover:border-gold hover:text-gold-text",
};

export function SocialIconLinks({
  items,
  tone = "dark",
}: SocialIconLinksProps) {
  const activeItems = items.filter(
    (item): item is SocialLinkItem & { href: string } => Boolean(item.href)
  );
  if (activeItems.length === 0) {
    return null;
  }

  const baseClass = TONE_CLASSES[tone];

  return (
    <ul className="flex items-center gap-1.5" aria-label="Social links">
      {activeItems.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${baseClass}`}
          >
            <BrandIcon name={item.id} className="h-3.5 w-3.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
