"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface NotFoundQuickLink {
  label: string;
  href: string;
  category: string;
}

interface FormationNotFoundFinderProps {
  links: readonly NotFoundQuickLink[];
}

/** Accessible instant search/filter across Formation routes for the 404 recovery page. */
export function FormationNotFoundFinder({
  links,
}: FormationNotFoundFinderProps) {
  const [query, setQuery] = useState("");
  const cleanQuery = query.trim().toLowerCase();

  const matches = cleanQuery
    ? links.filter(
        (item) =>
          item.label.toLowerCase().includes(cleanQuery) ||
          item.category.toLowerCase().includes(cleanQuery)
      )
    : links.slice(0, 8);

  return (
    <div className="mt-8">
      <label
        htmlFor="formation-404-search"
        className="block text-xs font-semibold tracking-[0.14em] text-primary uppercase"
      >
        Search Formation pages
      </label>
      <div className="relative mt-2">
        <Search
          className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          id="formation-404-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services, licenses, pricing, contact..."
          className="w-full rounded-[var(--radius-sm)] border border-border-strong/75 bg-card py-3 ps-10 pe-4 text-sm text-ink placeholder:text-ink-muted focus:border-primary"
        />
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {matches.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              className="flex items-center justify-between rounded-[var(--radius-xs)] border border-border-subtle bg-page px-4 py-3 text-sm font-medium text-primary transition-colors hover:border-gold hover:bg-subtle"
            >
              <span>{item.label}</span>
              <span className="text-[11px] text-ink-muted uppercase">{item.category}</span>
            </Link>
          </li>
        ))}
      </ul>

      {matches.length === 0 ? (
        <p className="mt-4 text-xs text-ink-secondary">
          No matching Formation route found. Try exploring Services or contacting our office.
        </p>
      ) : null}
    </div>
  );
}
