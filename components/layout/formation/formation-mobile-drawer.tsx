"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import type { FormationNavigationData } from "@/types/formation";

interface FormationMobileDrawerProps {
  nav: FormationNavigationData;
}

export function FormationMobileDrawer({ nav }: FormationMobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [drawerTop, setDrawerTop] = useState(68);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function syncDrawerTop() {
    const header = buttonRef.current?.closest("header");
    if (header) {
      setDrawerTop(Math.round(header.getBoundingClientRect().bottom));
    }
  }

  function handleToggle() {
    if (!isOpen) {
      syncDrawerTop();
    }
    setIsOpen((prev) => !prev);
  }

  useEffect(() => {
    if (!isOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function handleResize() {
      syncDrawerTop();
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={handleToggle}
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-[var(--radius-sm)] border border-header-outline-border text-header-outline-text transition-colors hover:bg-header-outline-hover"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen ? (
        <div
          style={{ height: `calc(100dvh - ${drawerTop}px)` }}
          className="absolute inset-x-0 top-full z-[var(--z-header)] overflow-y-auto overscroll-contain border-t border-border-subtle bg-card px-5 py-6 text-start text-ink shadow-[var(--shadow-panel)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            <ul className="flex flex-col gap-1 border-b border-border-subtle pb-4">
              {nav.primaryLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={item.href === "/formation"}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold text-primary hover:bg-primary-tint"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-b border-border-subtle pb-4">
              <p className="px-3 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">{nav.servicesDropdown.label}</p>
              <ul className="mt-2 flex flex-col gap-1">
                {nav.servicesDropdown.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false} onClick={() => setIsOpen(false)} className="block rounded-[var(--radius-sm)] px-3 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-primary">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-b border-border-subtle pb-4">
              <p className="px-3 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">{nav.licensesDropdown.label}</p>
              <ul className="mt-2 flex flex-col gap-1">
                {nav.licensesDropdown.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false} onClick={() => setIsOpen(false)} className="block rounded-[var(--radius-sm)] px-3 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-primary">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3" onClick={() => setIsOpen(false)}>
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
      ) : null}
    </div>
  );
}
