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
    <div className="divide-y divide-border-strong/65 border-y border-border-strong/65">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="group">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-start text-base font-semibold text-primary transition-colors hover:text-gold-text motion-reduce:transition-none sm:py-6 sm:text-lg"
              >
                <span className="font-serif leading-snug">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 transition-colors ${
                    isOpen ? "text-gold-text" : "text-ink-muted group-hover:text-primary"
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
              hidden={!isOpen}
              className="pe-8 pb-6 text-sm leading-[1.7] text-ink-secondary sm:text-base"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
