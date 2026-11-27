import Link from "next/link";

interface FooterLinkItem {
  label: string;
  href: string;
}

interface BrandFooterProps {
  brandName: string;
  copyrightYear: number;
  marketLabel: string;
  links: readonly FooterLinkItem[];
}

export function BrandFooter({
  brandName,
  copyrightYear,
  marketLabel,
  links,
}: BrandFooterProps) {
  return (
    <footer className="border-t border-footer-border bg-footer-bg transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-start text-xs font-medium tracking-[0.12em] text-footer-muted uppercase">
          © {copyrightYear} {brandName} · Kingdom of {marketLabel}
        </p>

        <nav
          aria-label="Department navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold tracking-[0.1em] text-footer-text uppercase transition-colors duration-[var(--duration-fast)] hover:text-footer-link-hover motion-reduce:transition-none"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
