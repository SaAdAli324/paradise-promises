import Image from "next/image";
import Link from "next/link";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelZiyaratDestination } from "@/types/travel";

interface TravelZiyaratCardProps {
  destination: TravelZiyaratDestination;
  variant: "lead" | "side";
  revealDelay?: number;
}

export function TravelZiyaratCard({
  destination,
  variant,
  revealDelay = 0,
}: TravelZiyaratCardProps) {
  const isLead = variant === "lead";
  const whatsappHref = buildWhatsAppHref(destination.whatsappPrefill, "travel");

  return (
    <article
      data-reveal="up"
      data-reveal-delay={revealDelay > 0 ? String(revealDelay) : undefined}
      className={`group relative flex flex-col justify-end overflow-hidden border border-border-gold-soft ${
        isLead
          ? "min-h-[380px] rounded-t-[160px] rounded-b-[var(--radius-lg)] shadow-[var(--shadow-panel)] lg:col-span-7 lg:min-h-[540px]"
          : "min-h-[258px] flex-1 rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]"
      }`}
    >
      <Image
        src={destination.image}
        alt={destination.alt}
        fill
        sizes={isLead ? "(max-width: 1023px) 100vw, 58vw" : "(max-width: 1023px) 100vw, 42vw"}
        placeholder="blur"
        className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-primary-deep/92 via-primary-deep/45 to-transparent"
      />
      <div className={`relative z-10 text-on-primary ${isLead ? "p-7 sm:p-10" : "p-6"}`}>
        <span className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
          {destination.tag}
        </span>
        <h3 className={`mt-1.5 font-serif font-semibold ${isLead ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
          <Link href={destination.href} prefetch={false} className="hover:text-gold-bright">
            {destination.title}
          </Link>
        </h3>
        <p className={`mt-1.5 text-on-primary-secondary ${isLead ? "max-w-md text-sm" : "text-xs"}`}>
          {destination.subtitle}
        </p>
        {whatsappHref.startsWith("https://") ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-gold-bright uppercase hover:text-on-primary"
          >
            <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
            <span>Book tour</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
