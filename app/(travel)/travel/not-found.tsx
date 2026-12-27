import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";

export default function TravelNotFoundPage() {
  const whatsappHref = buildWhatsAppHref(
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like assistance with private transport or Ziyarat in Saudi Arabia.",
    "travel"
  );

  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-subtle px-5 py-20 text-center sm:px-8">
      <div className="mx-auto max-w-xl rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-8 shadow-[var(--shadow-panel)] sm:p-12">
        <Compass className="mx-auto h-10 w-10 text-gold-text" aria-hidden="true" />
        <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
          Paradise Promises Travels & Tours
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-primary sm:text-4xl">
          This travel page is being prepared
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          You can explore our Travel Home page or message our Madinah booking
          desk directly on WhatsApp for immediate transfer quotes and Ziyarat
          schedules.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {whatsappHref.startsWith("https://") ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-xs)] bg-primary px-6 py-3 text-xs font-semibold tracking-[0.15em] text-on-primary uppercase transition-colors hover:bg-primary-hover"
            >
              <BrandIcon name="whatsapp" className="h-4 w-4 text-gold-bright" />
              <span>Book on WhatsApp</span>
            </a>
          ) : null}

          <Link
            href="/travel"
            className="inline-flex min-h-12 items-center gap-1.5 border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.15em] text-primary uppercase transition-colors hover:border-gold-text hover:text-gold-text"
          >
            <span>Return to Travel Home</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
