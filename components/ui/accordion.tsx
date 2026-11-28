"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/types/formation";

interface AccordionProps {
  items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-[var(--radius-md)] border transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none ${
              isOpen
                ? "border-border-gold-ring border-s-4 border-s-gold bg-card shadow-[var(--shadow-card)]"
                : "border-border-subtle bg-page/70 hover:border-border-strong hover:bg-card"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold text-primary transition-colors hover:text-gold-text motion-reduce:transition-none"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-gold-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-gold bg-gold text-primary-deep"
                      : "border-border-strong bg-card text-primary"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="ps-13 pe-6 pb-5 text-sm leading-relaxed text-ink-secondary"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
