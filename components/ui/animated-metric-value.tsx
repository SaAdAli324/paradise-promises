"use client";

import { useEffect, useRef } from "react";

interface AnimatedMetricValueProps {
  value: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  useGrouping: boolean;
  suffix: string;
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^\d]*)(\d+(?:,\d+)*(?:\.\d+)?)(.*)$/);
  if (!match) {
    return null;
  }

  const [, prefix = "", numStr = "", suffix = ""] = match;
  const target = Number(numStr.replace(/,/g, ""));
  if (!Number.isFinite(target) || target <= 0) {
    return null;
  }

  const decimalPart = numStr.split(".")[1];
  return {
    prefix,
    target,
    decimals: decimalPart ? decimalPart.length : 0,
    useGrouping: numStr.includes(","),
    suffix,
  };
}

/** Counts smoothly from 0 to the target metric on first viewport intersection without re-renders. */
export function AnimatedMetricValue({ value }: AnimatedMetricValueProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    const parsed = parseMetricValue(value);
    if (
      !el ||
      !parsed ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: parsed.decimals,
      maximumFractionDigits: parsed.decimals,
      useGrouping: parsed.useGrouping,
    });

    const startCounting = () => {
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        el.textContent =
          progress >= 1
            ? value
            : `${parsed.prefix}${formatter.format(
                parsed.decimals > 0 ? current : Math.round(current)
              )}${parsed.suffix}`;
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          startCounting();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={spanRef} className="tabular-nums" aria-label={value}>
      {value}
    </span>
  );
}
