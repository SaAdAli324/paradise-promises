import type { ReactNode } from "react";

interface PreviewSectionProps {
  title: string;
  withTopBorder?: boolean;
  children: ReactNode;
}

export function PreviewSection({
  title,
  withTopBorder = false,
  children,
}: PreviewSectionProps) {
  return (
    <div
      className={
        withTopBorder ? "mt-3 border-t border-border-subtle pt-2.5" : "mt-2.5"
      }
    >
      <p className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
        {title}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
