"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavDropdownGroup } from "@/types/formation";

interface FormationNavDropdownProps {
  group: NavDropdownGroup;
}

export function FormationNavDropdown({ group }: FormationNavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const isWideMenu = group.items.length > 6;

  useLayoutEffect(() => {
    return () => setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex min-h-10 items-center gap-1 rounded-[var(--radius-xs)] px-2 py-1.5 text-[13px] font-semibold text-header-outline-text transition-colors hover:text-gold-bright motion-reduce:transition-none"
      >
        <span>{group.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <div
          id={menuId}
          className={`absolute start-0 top-full z-[var(--z-header)] mt-2 rounded-[var(--radius-md)] border border-border-subtle bg-card p-2.5 shadow-[var(--shadow-panel)] ${
            isWideMenu ? "w-[31rem]" : "w-60"
          }`}
        >
          <ul
            className={
              isWideMenu
                ? "grid grid-cols-2 gap-x-1.5 gap-y-0.5"
                : "flex flex-col gap-0.5"
            }
          >
            {group.items.map((item, index) => (
              <li
                key={item.href}
                className={
                  isWideMenu && index === 0
                    ? "col-span-2 mb-1 border-b border-border-subtle pb-1.5"
                    : undefined
                }
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-[var(--radius-sm)] px-3 py-2 text-start text-xs transition-colors hover:bg-primary-tint hover:text-primary ${
                    isWideMenu && index === 0
                      ? "font-semibold text-primary"
                      : "font-medium text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
