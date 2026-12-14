"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import type { FormationNavigationData } from "@/types/formation";

interface FormationMobileDrawerProps {
  nav: FormationNavigationData;
  brandName: string;
}

export function FormationMobileDrawer({
  nav,
  brandName,
}: FormationMobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const prev = {
      position: document.body.style.position,
      top: document.body.style.top,
      insetInline: document.body.style.insetInline,
      overflow: document.body.style.overflow,
    };

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.insetInline = "0";
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.position = prev.position;
      document.body.style.top = prev.top;
      document.body.style.insetInline = prev.insetInline;
      document.body.style.overflow = prev.overflow;
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const dropdownGroups = [nav.servicesDropdown, nav.licensesDropdown];

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-[var(--radius-sm)] border border-header-outline-border text-header-outline-text transition-colors hover:bg-header-outline-hover"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className="fixed inset-0 z-[var(--z-curtain)] flex flex-col bg-card text-ink xl:hidden"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-header-border bg-header-bg px-5 py-3.5 text-header-brand sm:px-8">
                <span className="font-serif text-lg font-bold tracking-[0.04em]">
                  {brandName}
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={close}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-[var(--radius-sm)] border border-header-outline-border text-header-outline-text transition-colors hover:bg-header-outline-hover"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-5 py-6 text-start sm:px-8"
              >
                <ul className="flex flex-col gap-1 border-b border-border-subtle pb-4">
                  {nav.primaryLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        prefetch={item.href === "/formation"}
                        onClick={close}
                        className="block rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold text-primary hover:bg-primary-tint"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {dropdownGroups.map((group) => (
                  <div
                    key={group.label}
                    className="border-b border-border-subtle pb-4"
                  >
                    <p className="px-3 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                      {group.label}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            prefetch={false}
                            onClick={close}
                            className="block rounded-[var(--radius-sm)] px-3 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-primary"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="flex flex-col gap-3 pb-4" onClick={close}>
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
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
