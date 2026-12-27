import { CheckCircle2 } from "lucide-react";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import type { FaqItem } from "@/types/common";
import type {
  TravelRoundTripComparisonRow,
  TravelRoundTripDetail,
} from "@/types/travel-pages";

interface TravelRoundTripsPageViewProps {
  packages: readonly TravelRoundTripDetail[];
  comparison: readonly TravelRoundTripComparisonRow[];
  faqs: readonly FaqItem[];
}

export function TravelRoundTripsPageView({
  packages,
  comparison,
  faqs,
}: TravelRoundTripsPageViewProps) {
  return (
    <>
      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {packages.map((pkg) => {
              const whatsappHref = buildWhatsAppHref(pkg.whatsappPrefill, "travel");
              const featured = Boolean(pkg.featured);
              return (
                <article
                  key={pkg.id}
                  data-surface={featured ? "dark" : undefined}
                  className={`flex flex-col justify-between rounded-[var(--radius-md)] border-t-[3px] border-t-gold p-7 ${
                    featured
                      ? "bg-primary text-on-primary shadow-[var(--shadow-panel)]"
                      : "border border-border-gold-soft bg-card text-ink shadow-[var(--shadow-card)]"
                  }`}
                >
                  <div>
                    <span className={`font-mono text-xs tracking-[0.16em] uppercase ${featured ? "text-gold-bright" : "text-gold-text"}`}>
                      {pkg.code}
                    </span>
                    <h2 className={`mt-2 font-serif text-2xl font-semibold ${featured ? "text-on-primary" : "text-primary"}`}>
                      {pkg.title}
                    </h2>
                    <p className={`mt-2 font-mono text-xs ${featured ? "text-gold-bright" : "text-primary"}`}>
                      {pkg.routeLine}
                    </p>
                    <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-on-primary-secondary" : "text-ink-secondary"}`}>
                      {pkg.summary}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {pkg.legs.map((leg) => (
                        <li key={leg} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-gold-bright" : "text-primary"}`}
                            aria-hidden="true"
                          />
                          <span>{leg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {whatsappHref.startsWith("https://") ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-[var(--radius-pill)] px-5 py-2.5 text-xs font-semibold transition-colors ${
                        featured
                          ? "bg-gold text-primary-deep hover:bg-gold-bright"
                          : "bg-primary text-on-primary hover:bg-primary-hover"
                      }`}
                    >
                      <BrandIcon name="whatsapp" className="h-4 w-4" />
                      <span>Quote {pkg.code}</span>
                    </a>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border-gold-soft bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
            Circuit Comparison
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-md)] border border-border-gold-soft">
            <table className="w-full min-w-[640px] text-start text-sm">
              <thead className="bg-primary text-on-primary">
                <tr>
                  <th className="p-4 text-start font-mono text-xs uppercase">Detail</th>
                  <th className="p-4 text-start font-mono text-xs uppercase">Round Trip A</th>
                  <th className="p-4 text-start font-mono text-xs uppercase">Round Trip B</th>
                  <th className="p-4 text-start font-mono text-xs uppercase">Round Trip C</th>
                  <th className="p-4 text-start font-mono text-xs uppercase">Custom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-gold-soft bg-card">
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="p-4 text-start font-semibold text-primary">
                      {row.feature}
                    </th>
                    <td className="p-4 text-ink-secondary">{row.trackA}</td>
                    <td className="p-4 text-ink-secondary">{row.trackB}</td>
                    <td className="p-4 text-ink-secondary">{row.trackC}</td>
                    <td className="p-4 text-ink-secondary">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <TravelFaqBand
        eyebrow="Circuit Details"
        heading="Round-Trip Questions"
        summary="Scheduling flexibility, Ziyarat days, and matching the right vehicle class."
        items={faqs}
        image={heroPanoramicHejaz}
        imageAlt="Scenic Saudi highway connecting Makkah and Madinah"
        surface="page"
      />
    </>
  );
}
