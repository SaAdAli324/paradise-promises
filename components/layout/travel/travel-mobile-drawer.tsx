"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { TravelMobileDrawerPanel } from "@/components/layout/travel/travel-mobile-drawer-panel";
import type { TravelNavigationData } from "@/types/travel";

interface TravelMobileDrawerProps {
  nav: TravelNavigationData;
  brandName: string;
}

/** Mobile menu trigger with scroll-locked full-screen portal drawer. */
export function TravelMobileDrawer({ nav, brandName }: TravelMobileDrawerProps) {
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
            <TravelMobileDrawerPanel
              nav={nav}
              brandName={brandName}
              onClose={() => setIsOpen(false)}
            />,
            document.body
          )
        : null}
    </div>
  );
}
