import type { ReactNode } from "react";
import { TravelFooter } from "@/components/layout/travel/travel-footer";
import { TravelHeader } from "@/components/layout/travel/travel-header";
import { TravelTopBar } from "@/components/layout/travel/travel-top-bar";
import { FloatingWhatsAppButton } from "@/components/ui/floating-whatsapp-button";

export default function TravelLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      data-vertical="travel"
      className="flex min-h-dvh flex-1 flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <TravelTopBar />
      <TravelHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <TravelFooter />
      <FloatingWhatsAppButton
        departmentId="travel"
        ariaLabel="Chat with Paradise Promises Travels & Tours on WhatsApp"
        message="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia."
      />
    </div>
  );
}
