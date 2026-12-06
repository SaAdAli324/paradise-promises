import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FormationNotFoundFinder,
  type NotFoundQuickLink,
} from "@/components/sections/formation/formation-not-found-finder";
import { getAllFormationLicenses } from "@/content/formation/licenses-data";
import { getAllFormationServices } from "@/content/formation/services-data";

export default function FormationNotFoundPage() {
  const quickLinks: NotFoundQuickLink[] = [
    { label: "Paradise Formations Home", href: "/formation", category: "Page" },
    { label: "About Us", href: "/formation/about", category: "Page" },
    { label: "Services Overview", href: "/formation/services", category: "Page" },
    { label: "Licenses Overview", href: "/formation/licenses", category: "Page" },
    { label: "Pricing", href: "/formation/pricing", category: "Page" },
    { label: "Packages", href: "/formation/packages", category: "Page" },
    { label: "Contact Us", href: "/formation/contact", category: "Page" },
    { label: "Our Clients", href: "/formation/clients", category: "Page" },
    { label: "Gallery", href: "/formation/gallery", category: "Page" },
    { label: "Blog & Guides", href: "/formation/blog", category: "Page" },
    ...getAllFormationServices().map((s) => ({
      label: s.title,
      href: `/formation/services/${s.slug}`,
      category: "Service",
    })),
    ...getAllFormationLicenses().map((l) => ({
      label: l.title,
      href: `/formation/licenses/${l.slug}`,
      category: "License",
    })),
  ];

  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-subtle px-5 py-16 sm:px-8 lg:py-24">
      <div className="w-full max-w-3xl rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-panel)] sm:p-12">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          The URL may have moved or been typed incorrectly. Search below or return directly to our main pages.
        </p>

        <FormationNotFoundFinder links={quickLinks} />

        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border-subtle pt-6">
          <Link
            href="/formation"
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-on-primary uppercase hover:bg-primary-hover"
          >
            <span>Go to Formations Home</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/formation/contact"
            className="border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.14em] text-primary uppercase hover:border-gold-text hover:text-gold-text"
          >
            Contact Advisory Desk
          </Link>
        </div>
      </div>
    </section>
  );
}
