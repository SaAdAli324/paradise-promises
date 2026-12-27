"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";

function toHijriString(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return "Select a valid date";
  }
  return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(parsed);
}

export function TravelHijriWidget() {
  const [dateInput, setDateInput] = useState("2026-12-26");
  const hijriResult = toHijriString(dateInput);

  return (
    <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 text-gold-text">
        <Calendar className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] uppercase">
          Umm al-Qura Hijri Converter
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 items-end gap-5 sm:grid-cols-12">
        <label className="block space-y-1.5 sm:col-span-5">
          <span className="block font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            Select Gregorian Date
          </span>
          <input
            type="date"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-card px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </label>

        <div className="rounded-[var(--radius-sm)] border border-border-gold-soft bg-card p-4 sm:col-span-7">
          <span className="block font-mono text-[11px] tracking-[0.12em] text-gold-text uppercase">
            Hijri Equivalent
          </span>
          <p className="mt-1 font-serif text-xl font-semibold text-primary">
            {hijriResult}
          </p>
        </div>
      </div>
    </div>
  );
}
