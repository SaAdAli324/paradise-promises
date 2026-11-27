import type { ReactNode } from "react";
import { GatewayFooter } from "@/components/layout/gateway/gateway-footer";
import { GatewayHeader } from "@/components/layout/gateway/gateway-header";

export default function GatewayLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      data-vertical="gateway"
      className="flex min-h-dvh flex-1 flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <GatewayHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <GatewayFooter />
    </div>
  );
}
