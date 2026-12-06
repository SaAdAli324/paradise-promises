"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Top gold progress rail shown during client-side route transitions, then unmounted. */
export function RouteProgressBar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [sweepId, setSweepId] = useState(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setSweepId((id) => id + 1);
  }

  useEffect(() => {
    if (sweepId === 0) {
      return;
    }

    const safetyTimer = window.setTimeout(() => setSweepId(0), 560);
    return () => window.clearTimeout(safetyTimer);
  }, [sweepId]);

  if (sweepId === 0) {
    return null;
  }

  return (
    <div
      key={sweepId}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[3px] overflow-hidden"
    >
      <span
        onAnimationEnd={() => setSweepId(0)}
        className="pp-route-rail-bar pp-origin-inline-start block h-full w-full"
      />
    </div>
  );
}
