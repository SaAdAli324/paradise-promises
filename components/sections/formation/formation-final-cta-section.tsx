import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { FormationHomeData } from "@/types/formation";

interface FormationFinalCtaSectionProps {
  data: FormationHomeData["finalCta"];
}

export function FormationFinalCtaSection({
  data,
}: FormationFinalCtaSectionProps) {
  const whatsappHref = buildWhatsAppHref(
    data.whatsappPrefillMessage,
    "formation"
  );
  const isExternalWhatsApp = whatsappHref.startsWith("https://");

  return (
    <section
      id="consultation"
      data-surface="dark"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-border-gold-soft bg-primary py-24 text-on-primary lg:py-32"
    >
      {data.backgroundPhoto ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={data.backgroundPhoto}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/92 to-primary/70 rtl:bg-linear-to-l" />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div data-reveal="up" className="max-w-2xl text-start">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="final-cta-heading"
              className="mt-5 font-serif text-3xl leading-[1.06] font-semibold tracking-[-0.02em] text-on-primary sm:text-4xl lg:text-[3.1rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-on-primary-secondary sm:text-lg">
              {data.summaryLine}
            </p>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="2"
            className="flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <Link
              href={data.ctaHref}
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-xs)] bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-primary-deep uppercase transition-colors hover:bg-gold-bright"
            >
              <span>{data.ctaLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>

            {isExternalWhatsApp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 border-b border-border-white-soft pb-1 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <BrandIcon name="whatsapp" className="h-[18px] w-[18px]" />
                <span>{data.whatsappCtaLabel}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
