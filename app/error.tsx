"use client";

import { useEffect } from "react";
import Link from "next/link";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center bg-page px-5 py-16 text-ink sm:px-8"
    >
      <div className="w-full max-w-xl rounded-[var(--radius-md)] border border-border-subtle bg-card p-8 text-start shadow-[var(--shadow-card)] sm:p-10">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-primary">
          We could not load this view.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Please try loading the page again or return to the department gateway.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-on-primary uppercase transition-colors hover:bg-primary-hover"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] border border-border-strong bg-card px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary-tint"
          >
            Return to Gateway
          </Link>
        </div>
      </div>
    </main>
  );
}
