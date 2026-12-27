import { ShieldCheck } from "lucide-react";
import { AnimatedMetricValue } from "@/components/ui/animated-metric-value";
import type { TravelStatItem } from "@/types/travel";

interface TravelCredentialsBarProps {
  stats: readonly TravelStatItem[];
  registrationsLabel: string;
  registrations: readonly string[];
  flushTop?: boolean;
}

export function TravelCredentialsBar({
  stats,
  registrationsLabel,
  registrations,
  flushTop = false,
}: TravelCredentialsBarProps) {
  return (
    <div
      className={`${
        flushTop ? "mt-10" : "mt-16"
      } grid grid-cols-1 items-center gap-10 border-y border-gold/35 py-10 lg:grid-cols-12`}
    >
      <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-6">
        {stats.map((stat, index) => (
          <div
            key={stat.id}
            className={
              index > 0 ? "sm:border-s sm:border-gold/30 sm:ps-6" : undefined
            }
          >
            <dd className="font-serif text-4xl leading-none font-semibold text-gold-bright lg:text-5xl">
              <AnimatedMetricValue value={stat.value} />
            </dd>
            <dt className="mt-2.5 font-mono text-[11px] tracking-[0.14em] text-on-primary-secondary uppercase">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>

      <div className="lg:col-span-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-gold-bright uppercase">
          {registrationsLabel}
        </p>
        <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {registrations.map((reg) => (
            <li
              key={reg}
              className="flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-gold/35 bg-primary-deep/70 px-3.5 py-2.5 text-xs font-medium text-on-primary"
            >
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-gold-bright"
                aria-hidden="true"
              />
              <span>{reg}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
