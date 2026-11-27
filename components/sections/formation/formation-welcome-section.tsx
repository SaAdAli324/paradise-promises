import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { StatusBadge } from "@/components/ui/status-badge";
import type { DepartmentConfig, FormationHomeContent } from "@/types/department";

interface FormationWelcomeSectionProps {
  department: DepartmentConfig;
  content: FormationHomeContent;
}

export function FormationWelcomeSection({
  department,
  content,
}: FormationWelcomeSectionProps) {
  return (
    <div className="flex flex-1 flex-col">
      <section
        data-surface="dark"
        aria-labelledby="formation-heading"
        className="bg-primary text-on-primary transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
      >
        <div className="pp-reveal mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12">
          <div className="text-start lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <DepartmentSeal
                logo={department.logo}
                alt={department.logoAlt}
                monogram={department.monogram}
                logoFit={department.logoFit}
                size="md"
              />
              <StatusBadge
                status={department.status}
                label={department.statusLabel}
                surface="photo"
              />
            </div>

            <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-gold-bright uppercase">
              {content.eyebrow}
            </p>

            <h1
              id="formation-heading"
              className="mt-2 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-on-primary sm:text-5xl"
            >
              {content.heading}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-on-primary-secondary">
              {content.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink
                href={content.backHref}
                variant="outline-white"
                transitionTypes={["nav-back"]}
              >
                {content.backLabel}
              </ActionLink>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-border-gold-ring shadow-[var(--shadow-panel)] lg:col-span-5">
            <Image
              src={department.showcaseImage}
              alt={department.showcaseImageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 42vw"
              placeholder="blur"
              priority
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 sm:px-8">
        <div className="pp-reveal-stagger-1 max-w-3xl rounded-[var(--radius-md)] border border-border-subtle bg-card p-6 text-start shadow-[var(--shadow-card)] sm:p-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-text uppercase">
            {department.indexLabel} · {department.name}
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {content.scopeNote}
          </p>
        </div>
      </section>
    </div>
  );
}
