import type { ReactNode } from "react";
import { TravelFooter } from "@/components/layout/travel/travel-footer";
import { TravelHeader } from "@/components/layout/travel/travel-header";

export default function TravelLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      data-vertical="travel"
      className="flex min-h-dvh flex-1 flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <TravelHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <TravelFooter />
    </div>
  );
}
