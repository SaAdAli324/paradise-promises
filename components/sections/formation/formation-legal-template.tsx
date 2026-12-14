import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { FormationLegalDocument } from "@/types/formation-pages";

interface FormationLegalTemplateProps {
  doc: FormationLegalDocument;
}

/** Shared legal policy page layout for Privacy Policy and Terms of Use. */
export function FormationLegalTemplate({ doc }: FormationLegalTemplateProps) {
  return (
    <article className="bg-page">
      <header
        data-surface="dark"
        className="border-b border-border-gold-soft/60 bg-primary py-14 text-on-primary lg:py-20"
      >
        <div className="mx-auto max-w-[1040px] px-5 text-start sm:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/formation" },
              { label: doc.title },
            ]}
            surface="dark"
          />
          <p className="mt-7 text-xs font-semibold tracking-[0.22em] text-gold-bright uppercase">
            {doc.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.02em] text-on-primary sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-primary-secondary">
            {doc.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1040px] px-5 py-16 text-start sm:px-8 lg:py-24">
        {doc.noticeBanner ? (
          <aside className="mb-10 flex items-start gap-3 rounded-[var(--radius-sm)] border border-border-gold-soft bg-status-dev-bg p-5 text-xs leading-relaxed text-status-dev-text">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{doc.noticeBanner}</p>
          </aside>
        ) : null}

        <div className="space-y-10 divide-y divide-border-subtle">
          {doc.sections.map((section) => (
            <section key={section.heading} className="pt-8 first:pt-0">
              <h2 className="font-serif text-2xl font-semibold text-primary">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-[1.75] text-ink-secondary sm:text-base">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-14 border-t border-border-strong/60 pt-8">
          <Link
            href="/formation/contact"
            className="inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.15em] text-primary uppercase hover:border-gold-text hover:text-gold-text"
          >
            <span>Contact us with legal or privacy questions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
