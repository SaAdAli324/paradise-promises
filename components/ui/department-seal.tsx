import Image, { type StaticImageData } from "next/image";
import type { LogoFit } from "@/types/department";

export type DepartmentSealMotion = "interactive" | "loader" | "none";

interface DepartmentSealProps {
  logo: StaticImageData | null;
  alt: string;
  monogram?: string;
  size?: "sm" | "md" | "lg" | "xl";
  motion?: DepartmentSealMotion;
  logoFit?: LogoFit;
  preload?: boolean;
}

const sizeClasses = {
  sm: "h-10 w-10 p-0.5 text-xs",
  md: "h-16 w-16 p-1 text-sm sm:h-[4.25rem] sm:w-[4.25rem]",
  lg: "h-20 w-20 p-1.5 text-lg sm:h-24 sm:w-24",
  xl: "h-24 w-24 p-1.5 text-2xl sm:h-28 sm:w-28",
} as const;

const imageSizes = {
  sm: "40px",
  md: "68px",
  lg: "96px",
  xl: "112px",
} as const;

const logoFitClasses: Record<LogoFit, string> = {
  standard: "scale-[1.06]",
  zoom: "scale-[1.38] translate-y-[1.5%]",
};

const motionClasses: Record<DepartmentSealMotion, string> = {
  interactive:
    "pp-seal-sheen pp-seal-sheen-hover transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
  loader: "pp-seal-breathe pp-seal-sheen pp-seal-sheen-loop",
  none: "",
};

export function DepartmentSeal({
  logo,
  alt,
  monogram = "PP",
  size = "md",
  motion = "interactive",
  logoFit = "standard",
  preload = false,
}: DepartmentSealProps) {
  if (!logo) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold bg-primary-deep shadow-[var(--shadow-seal)] ${sizeClasses[size]} ${motionClasses[motion]}`}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full border border-border-gold-soft font-serif font-semibold tracking-wider text-gold-bright">
          {monogram}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold bg-seal shadow-[var(--shadow-seal)] ${sizeClasses[size]} ${motionClasses[motion]}`}
    >
      <Image
        src={logo}
        alt={alt}
        sizes={imageSizes[size]}
        preload={preload}
        className={`h-full w-full rounded-full object-contain ${logoFitClasses[logoFit]}`}
      />
    </span>
  );
}
