"use client";

import { usePathname } from "next/navigation";

export function RouteProgressBar() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[var(--z-progress)] h-[3px] overflow-hidden"
    >
      <span className="pp-route-rail-bar pp-origin-inline-start block h-full w-full" />
    </div>
  );
}
