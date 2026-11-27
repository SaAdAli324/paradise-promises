import Image from "next/image";
import { DepartmentCard } from "@/components/sections/gateway/department-card";
import horizonSkySand from "@/public/images/gateway/horizon-sky-sand.jpg";
import horizonsky from "@/public/images/gateway/Untitled design.webp";
import type { GatewayContent } from "@/types/department";

interface GatewayPortalSectionProps {
  content: GatewayContent;
}

export function GatewayPortalSection({ content }: GatewayPortalSectionProps) {
  return (
    <section
      aria-labelledby="gateway-heading"
      className="relative flex flex-1 flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pp-gateway-custom-horizon pointer-events-none absolute inset-0 motion-reduce:transition-none"
      >
        <Image
          src={horizonsky}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          priority
          className="object-cover object-bottom"
        />
        <div className="pp-custom-horizon-veil absolute inset-0" />
      </div>

      <div
        aria-hidden="true"
        className="pp-gateway-horizon pointer-events-none absolute inset-0 motion-reduce:transition-none"
      >
        <Image
          src={horizonSkySand}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          priority
          className="object-cover object-bottom"
        />
        <div className="pp-horizon-veil absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pt-5 pb-5 sm:px-8 sm:pt-6 sm:pb-6">
        <div className="pp-reveal flex flex-col gap-3 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-start">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {content.eyebrow}
            </p>
            <h1
              id="gateway-heading"
              className="mt-1.5 font-serif text-3xl leading-[1.1] font-semibold tracking-tight text-primary sm:text-4xl"
            >
              <span>{content.headingLead}</span>{" "}
              <span className="italic text-gold-text">
                {content.headingAccent}
              </span>
            </h1>
          </div>

          <p className="max-w-md text-start text-sm leading-relaxed text-ink-secondary lg:text-end">
            {content.summary}
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 lg:h-[calc(100dvh-230px)] lg:min-h-[480px] lg:max-h-[720px] lg:flex-row">
          {content.cards.map((card, index) => (
            <DepartmentCard
              key={card.department.id}
              card={card}
              staggerIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
