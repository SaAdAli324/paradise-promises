import Link from "next/link";
import type { ReactNode } from "react";

export type ActionLinkVariant =
  | "primary"
  | "gold"
  | "outline-primary"
  | "outline-white"
  | "header-cta"
  | "header-outline";

interface ActionLinkProps {
  href: string;
  variant?: ActionLinkVariant;
  transitionTypes?: string[];
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ActionLinkVariant, string> = {
  primary:
    "bg-primary text-on-primary border border-primary hover:bg-primary-hover hover:border-primary-hover",
  gold: "bg-gold text-primary-deep border border-gold hover:bg-gold-hover hover:border-gold-hover",
  "outline-primary":
    "bg-card text-primary border border-border-strong hover:bg-primary-tint hover:border-primary",
  "outline-white":
    "bg-transparent text-on-primary border border-border-white-soft hover:bg-card hover:text-primary-deep hover:border-card",
  "header-cta":
    "bg-header-cta-bg text-header-cta-text border border-header-cta-border hover:bg-header-cta-hover hover:border-header-cta-hover",
  "header-outline":
    "bg-transparent text-header-outline-text border border-header-outline-border hover:bg-header-outline-hover",
};

export function ActionLink({
  href,
  variant = "primary",
  transitionTypes,
  className = "",
  children,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      transitionTypes={transitionTypes}
      className={`inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
