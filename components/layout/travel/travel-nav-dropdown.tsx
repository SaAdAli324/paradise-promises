"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { TravelNavDropdownGroup } from "@/types/travel";

interface TravelNavDropdownProps {
  group: TravelNavDropdownGroup;
}

/** Accessible desktop hover/click dropdown supporting single and multi-column submenus. */
export function TravelNavDropdown({ group }: TravelNavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const colCount = group.sections.length;
  const panelWidthClass =
    colCount >= 3
      ? "w-[40rem]"
      : colCount === 2 || group.wide
        ? "w-[32rem]"
        : "w-64";
  const gridColClass =
    colCount >= 3
      ? "grid-cols-3"
      : colCount === 2
        ? "grid-cols-2"
        : "grid-cols-1";

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1 border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap text-header-outline-text transition-colors hover:border-gold-bright hover:text-header-brand"
      >
        <span>{group.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] ${
            isOpen ? "rotate-180 text-gold-bright" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <div className={`absolute start-0 top-full z-[var(--z-header)] pt-2.5 ${panelWidthClass}`}>
          <div className="rounded-[var(--radius-lg)] border border-border-strong/60 bg-card p-5 text-start shadow-[var(--shadow-panel-hover)]">
            <div className={`grid gap-4 ${gridColClass}`}>
              {group.sections.map((section, idx) => (
                <div key={section.heading ?? idx}>
                  {section.heading ? (
                    <p className="mb-2 border-b border-border-subtle px-2.5 pb-1.5 text-[10px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                      {section.heading}
                    </p>
                  ) : null}
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          prefetch={false}
                          onClick={() => setIsOpen(false)}
                          className="block rounded-[var(--radius-xs)] px-2.5 py-2 transition-colors hover:bg-primary-tint"
                        >
                          <span className="block text-xs font-semibold text-primary">
                            {item.label}
                          </span>
                          {item.description ? (
                            <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                              {item.description}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
