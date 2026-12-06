import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbLinkItem } from "@/types/formation-pages";

interface BreadcrumbsProps {
  items: readonly BreadcrumbLinkItem[];
  surface?: "light" | "dark";
}

/** Accessible breadcrumb trail with logical directional chevrons. */
export function Breadcrumbs({ items, surface = "light" }: BreadcrumbsProps) {
  const linkClass =
    surface === "dark"
      ? "text-on-primary-muted transition-colors hover:text-gold-bright"
      : "text-ink-muted transition-colors hover:text-primary";
  const currentClass =
    surface === "dark" ? "text-gold-bright" : "text-primary font-semibold";
  const separatorClass =
    surface === "dark" ? "text-on-primary-muted/70" : "text-border-strong";

  return (
    <nav aria-label="Breadcrumb" className="text-start">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-[0.04em]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 shrink-0 rtl:rotate-180 ${separatorClass}`}
                />
              ) : null}

              {item.href && !isLast ? (
                <Link href={item.href} prefetch={false} className={linkClass}>
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={currentClass}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
