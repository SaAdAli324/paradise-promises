import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TravelIcon } from "@/components/sections/travel/travel-icon";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelPilgrimDeskSectionProps {
  data: TravelHomeData["pilgrimDeskChapter"];
}

export function TravelPilgrimDeskSection({
  data,
}: TravelPilgrimDeskSectionProps) {
  return (
    <section
      id="chapter-pilgrim-desk"
      aria-labelledby="travel-pilgrim-heading"
      className="border-y border-border-primary-subtle bg-primary-tint py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" data-reveal="up">
          <div className="flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
              {data.chapterLabel}
            </span>
          </div>
          <h2
            id="travel-pilgrim-heading"
            className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl"
          >
            {data.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {data.summary}
          </p>

          <div className="mt-8 divide-y divide-border-primary-subtle border-y border-border-primary-subtle">
            {data.careItems.map((item) => {
              const whatsappHref = buildWhatsAppHref(item.whatsappPrefill, "travel");
              return (
                <div key={item.id} className="flex items-start gap-4 py-5">
                  <TravelIcon
                    name={item.icon}
                    className="mt-0.5 h-7 w-7 shrink-0 text-gold-text"
                    strokeWidth={1.6}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl font-semibold text-primary">
                      <Link
                        href={item.href}
                        prefetch={false}
                        className="transition-colors hover:text-gold-text"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {item.description}
                    </p>
                    {whatsappHref.startsWith("https://") ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-gold-text"
                      >
                        <BrandIcon name="whatsapp" className="h-3.5 w-3.5 text-gold-text" />
                        <span>Request support</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-7 lg:self-start"
          data-reveal="up"
        >
          <div>
            <p className="font-mono text-xs leading-none tracking-[0.18em] text-gold-text uppercase">
              {data.utilitiesHeading}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {data.utilities.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  prefetch={false}
                  className="group flex flex-col justify-between rounded-[var(--radius-md)] border-t-2 border-t-gold bg-card p-5 shadow-[var(--shadow-card)] transition-colors hover:bg-primary hover:text-on-primary"
                >
                  <TravelIcon
                    name={item.icon}
                    className="h-6 w-6 text-gold-text transition-colors group-hover:text-gold-bright"
                    strokeWidth={1.6}
                  />
                  <span className="mt-4 font-serif text-base font-semibold text-primary transition-colors group-hover:text-on-primary">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div
            data-surface="dark"
            className="flex flex-col justify-between gap-5 rounded-[var(--radius-md)] bg-primary p-6 text-on-primary shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-7"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
                {data.b2bEyebrow}
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold">
                {data.b2bHeading}
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-on-primary-secondary">
                {data.b2bSummary}
              </p>
            </div>
            <Link
              href={data.b2bCtaHref}
              prefetch={false}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius-pill)] bg-gold px-5 py-2.5 text-xs font-semibold text-primary-deep transition-colors hover:bg-gold-bright"
            >
              <span>{data.b2bCtaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
