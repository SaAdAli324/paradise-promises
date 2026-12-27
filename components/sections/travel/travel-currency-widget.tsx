"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

const CURRENCIES = [
  { code: "PKR", label: "Pakistani Rupee (PKR)", defaultPerSar: 74.0 },
  { code: "USD", label: "US Dollar (USD)", defaultPerSar: 0.266 },
  { code: "GBP", label: "British Pound (GBP)", defaultPerSar: 0.21 },
  { code: "EUR", label: "Euro (EUR)", defaultPerSar: 0.25 },
] as const;

export function TravelCurrencyWidget() {
  const [sarAmount, setSarAmount] = useState("500");
  const [currencyCode, setCurrencyCode] = useState<string>("PKR");
  const [customRate, setCustomRate] = useState("74.0");

  function handleCurrencyChange(nextCode: string) {
    setCurrencyCode(nextCode);
    const matched = CURRENCIES.find((c) => c.code === nextCode);
    if (matched) {
      setCustomRate(String(matched.defaultPerSar));
    }
  }

  const amount = Number(sarAmount);
  const rate = Number(customRate);
  const converted =
    Number.isFinite(amount) && Number.isFinite(rate) && amount >= 0 && rate >= 0
      ? (amount * rate).toLocaleString("en-US", { maximumFractionDigits: 2 })
      : "—";

  return (
    <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 text-gold-text">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] uppercase">
          Editable SAR Trip Budget Estimator
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block space-y-1.5">
          <span className="block font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            Amount (SAR)
          </span>
          <input
            type="number"
            min="0"
            value={sarAmount}
            onChange={(e) => setSarAmount(e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-card px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            Target Currency
          </span>
          <select
            value={currencyCode}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-card px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="block font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            Your Rate (1 SAR =)
          </span>
          <input
            type="number"
            min="0"
            step="any"
            value={customRate}
            onChange={(e) => setCustomRate(e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-card px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 rounded-[var(--radius-sm)] border border-border-gold-soft bg-card p-4">
        <p className="font-serif text-2xl font-semibold text-primary">
          {converted} {currencyCode}
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          Estimate only—adjust the rate field above to match your bank or exchange counter.
        </p>
      </div>
    </div>
  );
}
