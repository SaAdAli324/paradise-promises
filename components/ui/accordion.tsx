"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/types/common";

interface AccordionProps {
  items: readonly FaqItem[];
}

/** Accessible single-open FAQ accordion with width-aware locked min-height so opening items never shifts section height. */
export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const containerRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastWidth = -1;

    const syncMinHeight = (force = false) => {
      const width = Math.round(container.clientWidth);
      if (!force && width === lastWidth) return;
      lastWidth = width;

      const headers = container.querySelectorAll<HTMLElement>(
        "[data-accordion-header]"
      );
      const panels = container.querySelectorAll<HTMLElement>(
        "[data-accordion-panel]"
      );

      let headerSum = 0;
      headers.forEach((el) => {
        headerSum += el.offsetHeight;
      });

      let maxPanel = 0;
      panels.forEach((el) => {
        if (el.offsetHeight > maxPanel) {
          maxPanel = el.offsetHeight;
        }
      });

      const borderAllowance = items.length + 2;
      container.style.minHeight = `${Math.ceil(headerSum + maxPanel + borderAllowance)}px`;
    };

    syncMinHeight(true);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncMinHeight(true);
      });
    }

    if (typeof ResizeObserver === "undefined") {
      return () => {
        cancelled = true;
      };
    }

    const observer = new ResizeObserver(() => syncMinHeight(false));
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [items]);

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <div ref={containerRef}>
      <div className="divide-y divide-border-strong/65 border-y border-border-strong/65">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const buttonId = `${baseId}-btn-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <div key={item.id} className="group">
              <h3 data-accordion-header>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className={`flex min-h-16 w-full items-center justify-between gap-6 py-5 text-start text-base font-semibold transition-colors hover:text-gold-text motion-reduce:transition-none sm:py-6 sm:text-lg ${
                    isOpen ? "text-gold-text" : "text-primary"
                  }`}
                >
                  <span className="font-serif leading-snug">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 transition-colors ${
                      isOpen
                        ? "text-gold-text"
                        : "text-ink-muted group-hover:text-primary"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-[var(--duration-base)] motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    data-accordion-panel
                    className="pe-8 pb-6 text-sm leading-[1.7] text-ink-secondary sm:text-base"
                  >
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
