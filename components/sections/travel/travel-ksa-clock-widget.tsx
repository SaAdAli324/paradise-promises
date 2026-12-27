"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function formatKsaNow(): { time: string; date: string } {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Riyadh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);
  const date = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Riyadh",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  return { time, date };
}

export function TravelKsaClockWidget() {
  const [ksa, setKsa] = useState<{ time: string; date: string }>(() => ({
    time: "--:--:--",
    date: "Loading Saudi Standard Time...",
  }));

  useEffect(() => {
    const update = () => setKsa(formatKsaNow());
    const initial = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(id);
    };
  }, []);

  return (
    <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 text-gold-text">
        <Clock className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] uppercase">
          Makkah &amp; Madinah · Arabia Standard Time (UTC+3)
        </span>
      </div>
      <p className="mt-4 font-serif text-4xl font-semibold text-primary tabular-nums sm:text-5xl">
        {ksa.time}
      </p>
      <p className="mt-2 text-sm text-ink-secondary">{ksa.date}</p>
      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        Check official Haramain daily timetables for exact Adhan and Iqamah minutes before scheduling hotel departures.
      </p>
    </div>
  );
}
