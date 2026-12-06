"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface FormationNavLinkProps {
  href: string;
  label: string;
}

/** Active-aware top navigation link for Formation routes. */
export function FormationNavLink({ href, label }: FormationNavLinkProps) {
  const pathname = usePathname();
  const isActive =
    href === "/formation"
      ? pathname === "/formation"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      prefetch={href === "/formation"}
      aria-current={isActive ? "page" : undefined}
      className={`border-b-2 px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors hover:text-gold-bright ${
        isActive
          ? "border-gold text-header-brand"
          : "border-transparent text-header-outline-text hover:border-gold/70"
      }`}
    >
      {label}
    </Link>
  );
}
