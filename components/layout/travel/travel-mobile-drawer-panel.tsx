"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import type { TravelNavigationData } from "@/types/travel";

interface TravelMobileDrawerPanelProps {
  nav: TravelNavigationData;
  brandName: string;
  onClose: () => void;
}

export function TravelMobileDrawerPanel({
  nav,
  brandName,
  onClose,
}: TravelMobileDrawerPanelProps) {
  const [openGroupId, setOpenGroupId] = useState<string | null>("services");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Travel mobile navigation menu"
      className="fixed inset-0 z-[var(--z-curtain)] flex flex-col bg-card text-ink xl:hidden"
    >
      <div className="flex shrink-0 items-center justify-between border-b border-header-border bg-header-bg px-5 py-3.5 text-header-brand sm:px-8">
        <span className="truncate font-serif text-lg font-bold tracking-[0.04em]">
          {brandName}
        </span>
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-header-outline-border text-header-outline-text transition-colors hover:bg-header-outline-hover"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-5 py-5 text-start sm:px-8"
      >
        <ul className="flex flex-col gap-1 border-b border-border-subtle pb-3">
          {nav.primaryLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={item.href === "/travel"}
                onClick={onClose}
                className="block rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold text-primary hover:bg-primary-tint"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {nav.dropdowns.map((group) => {
          const expanded = openGroupId === group.id;
          return (
            <div key={group.id} className="border-b border-border-subtle pb-3">
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpenGroupId(expanded ? null : group.id)}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-xs font-semibold tracking-[0.16em] text-gold-text uppercase hover:bg-subtle"
              >
                <span>{group.label}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {expanded ? (
                <div className="mt-2 space-y-3 ps-2">
                  {group.sections.map((section, idx) => (
                    <div key={section.heading ?? idx}>
                      {section.heading ? (
                        <p className="px-2 pb-1 text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                          {section.heading}
                        </p>
                      ) : null}
                      <ul className="space-y-0.5">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              prefetch={false}
                              onClick={onClose}
                              className="block rounded-[var(--radius-xs)] px-2 py-1.5 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-primary"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}

        <div className="flex flex-col gap-3 pt-2 pb-4" onClick={onClose}>
          <ActionLink href={nav.headerCtaHref} variant="primary" className="w-full">
            {nav.headerCtaLabel}
          </ActionLink>
          <Link
            href={nav.gatewayReturnHref}
            transitionTypes={["nav-back"]}
            className="text-center text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase hover:text-primary"
          >
            {nav.gatewayReturnLabel}
          </Link>
        </div>
      </nav>
    </div>
  );
}
