import { ArrowRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";

interface TravelBoardingStubProps {
  stubEyebrow: string;
  stubTitle: string;
  stubDescription: string;
  ctaLabel: string;
  whatsappHref: string;
}

export function TravelBoardingStub({
  stubEyebrow,
  stubTitle,
  stubDescription,
  ctaLabel,
  whatsappHref,
}: TravelBoardingStubProps) {
  return (
    <div className="flex flex-col justify-between bg-gold-tint/55 p-6 text-start sm:p-9 lg:col-span-4">
      <div>
        <span className="block font-mono text-[11px] tracking-[0.18em] text-gold-text uppercase">
          {stubEyebrow}
        </span>
        <p className="mt-2 font-serif text-lg font-semibold text-ink">
          {stubTitle}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
          {stubDescription}
        </p>
      </div>

      <div className="pt-6">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
        >
          <BrandIcon name="whatsapp" className="h-4 w-4 text-gold-bright" />
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
