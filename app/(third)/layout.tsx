import type { ReactNode } from "react";
import { ThirdFooter } from "@/components/layout/third/third-footer";
import { ThirdHeader } from "@/components/layout/third/third-header";

export default function ThirdLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      data-vertical="third"
      className="flex min-h-dvh flex-1 flex-col bg-page text-ink transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <ThirdHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <ThirdFooter />
    </div>
  );
}
