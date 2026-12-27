import Image from "next/image";
import { TravelCredentialsBar } from "@/components/sections/travel/travel-credentials-bar";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { siteConfig } from "@/config/site";
import saudiHospitalityColonnade from "@/public/images/travel/saudi-hospitality-colonnade.jpg";
import type { TravelStatItem } from "@/types/travel";

interface TravelAboutCredentialsSectionProps {
  stats: readonly TravelStatItem[];
  registrationsLabel: string;
  registrations: readonly string[];
}

export function TravelAboutCredentialsSection({
  stats,
  registrationsLabel,
  registrations,
}: TravelAboutCredentialsSectionProps) {
  return (
    <section
      data-surface="dark"
      aria-labelledby="about-credentials-heading"
      className="relative overflow-x-clip border-y border-border-gold-soft bg-primary py-20 text-on-primary lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={saudiHospitalityColonnade}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/82 to-primary-deep/94" />
        <CornerDotWave
          position="top-start"
          className="text-gold-bright opacity-35"
        />
        <CornerDotWave
          position="bottom-end"
          className="text-gold-bright opacity-25"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold-bright uppercase">
              Verified Track Record &amp; Approvals
            </span>
          </div>
          <h2
            id="about-credentials-heading"
            className="mt-4 font-serif text-3xl font-semibold text-on-primary sm:text-4xl"
          >
            Licensed Ground Hospitality Backed by Group Credentials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-on-primary-secondary sm:text-base">
            Operating from Madinah under {siteConfig.groupName} (CR No.{" "}
            {siteConfig.commercialRegistrationNumber}), coordinating private
            Umrah transfers, Ziyarat circuits, and B2B agency fleets across
            Saudi Arabia.
          </p>
        </div>

        <TravelCredentialsBar
          flushTop
          stats={stats}
          registrationsLabel={registrationsLabel}
          registrations={registrations}
        />
      </div>
    </section>
  );
}
