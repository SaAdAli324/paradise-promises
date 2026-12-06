import Image from "next/image";
import { DepartmentContactBox } from "@/components/sections/shared/department-contact-box";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { StatusBadge } from "@/components/ui/status-badge";
import type {
  DepartmentConfig,
  UnderDevelopmentContent,
} from "@/types/department";

interface UnderDevelopmentSectionProps {
  department: DepartmentConfig;
  content: UnderDevelopmentContent;
}

export function UnderDevelopmentSection({
  department,
  content,
}: UnderDevelopmentSectionProps) {
  return (
    <section
      aria-labelledby="under-development-heading"
      className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="pp-reveal grid w-full grid-cols-1 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-card shadow-[var(--shadow-card)] md:grid-cols-12">
        <div className="relative min-h-[260px] bg-primary-deep md:col-span-5 md:min-h-[420px]">
          <Image
            src={department.showcaseImage}
            alt={department.showcaseImageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 40vw"
            placeholder="blur"
            preload
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pp-panel-scrim pointer-events-none absolute inset-0"
          />
          <div className="relative z-10 flex h-full items-start p-6">
            <DepartmentSeal
              logo={department.logo}
              alt={department.logoAlt}
              monogram={department.monogram}
              logoFit={department.logoFit}
              size="lg"
              preload
            />
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 text-start sm:p-10 md:col-span-7 lg:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-gold-text">
              {department.indexLabel}
            </span>
            <StatusBadge
              status={department.status}
              label={content.eyebrow}
              surface="light"
            />
          </div>

          <h1
            id="under-development-heading"
            className="mt-4 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl"
          >
            {content.heading}
          </h1>

          {department.arabicName ? (
            <p
              lang="ar"
              dir="rtl"
              className="mt-1.5 text-base font-medium text-gold-text"
            >
              {department.arabicName}
            </p>
          ) : null}

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {content.summary}
          </p>

          <DepartmentContactBox departmentId={department.id} />

          <div className="mt-7 flex flex-wrap gap-3 border-t border-border-subtle pt-6">
            <ActionLink
              href={content.primaryCtaHref}
              variant="outline-primary"
              transitionTypes={["nav-back"]}
            >
              {content.primaryCtaLabel}
            </ActionLink>
            <ActionLink
              href={content.secondaryCtaHref}
              variant="primary"
              transitionTypes={["nav-forward"]}
            >
              {content.secondaryCtaLabel}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
