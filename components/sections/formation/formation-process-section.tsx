import type { FormationHomeData } from "@/types/formation";

interface FormationProcessSectionProps {
  data: FormationHomeData["process"];
}

export function FormationProcessSection({
  data,
}: FormationProcessSectionProps) {
  return (
    <section
      aria-labelledby="process-heading"
      className="border-y border-border-subtle bg-card py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 text-start lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {data.label}
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl"
            >
              {data.heading}
            </h2>
          </div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase">
            01 — 05
          </p>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-5 hidden h-px bg-border-gold-ring lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-4">
            {data.steps.map((step) => (
              <li
                key={step.number}
                className="group relative flex flex-col border-s border-border-gold-ring ps-6 text-start lg:border-s-0 lg:ps-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -start-[5px] top-1.5 h-2.5 w-2.5 rotate-45 border border-gold bg-card transition-colors group-hover:bg-gold lg:static lg:mb-6 lg:ms-2 lg:h-3 lg:w-3"
                />

                <div className="flex flex-1 flex-col rounded-[var(--radius-md)] border border-border-subtle bg-page p-5 transition-colors duration-[var(--duration-fast)] group-hover:border-gold group-hover:bg-card motion-reduce:transition-none">
                  <span className="font-serif text-3xl leading-none font-semibold text-gold-text">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
