import type { StaticImageData } from "next/image";
import { DepartmentSeal } from "@/components/ui/department-seal";
import type { LogoFit } from "@/types/department";

interface DepartmentLoaderProps {
  title: string;
  subtitle?: string;
  logo?: StaticImageData | null;
  logoAlt?: string;
  logoFit?: LogoFit;
  monogram?: string;
}

export function DepartmentLoader({
  title,
  subtitle = "Preparing portal",
  logo = null,
  logoAlt = "Department seal",
  logoFit = "standard",
  monogram = "PP",
}: DepartmentLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60dvh] w-full flex-1 flex-col items-center justify-center bg-page px-6 py-16 text-center"
    >
      <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
        <span
          aria-hidden="true"
          className="pp-seal-halo absolute inset-4 rounded-full border-2 border-gold/75"
        />
        <span
          aria-hidden="true"
          className="pp-loader-orbit absolute inset-0 rounded-full border-2 border-border-gold-soft border-t-gold"
        />
        <span
          aria-hidden="true"
          className="pp-loader-orbit-reverse absolute inset-2.5 rounded-full border border-border-subtle border-b-primary/55"
        />
        <DepartmentSeal
          logo={logo}
          alt={logoAlt}
          logoFit={logoFit}
          monogram={monogram}
          size="xl"
          motion="loader"
          preload
        />
      </div>

      <p className="pp-loader-text mt-7 font-serif text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
        {title}
      </p>
      <p className="pp-loader-text mt-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
        {subtitle}
      </p>

      <div
        aria-hidden="true"
        className="mt-5 h-0.5 w-36 overflow-hidden rounded-full bg-border-subtle"
      >
        <span className="pp-loader-shimmer block h-full w-full" />
      </div>
    </div>
  );
}
