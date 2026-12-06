import type { ReactNode } from "react";
import { FormationFooter } from "@/components/layout/formation/formation-footer";
import { FormationHeader } from "@/components/layout/formation/formation-header";
import { FormationTopBar } from "@/components/layout/formation/formation-top-bar";
import { FloatingWhatsAppButton } from "@/components/ui/floating-whatsapp-button";

export default function FormationLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      data-vertical="formation"
      className="flex min-h-dvh flex-1 flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <FormationTopBar />
      <FormationHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <FormationFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
