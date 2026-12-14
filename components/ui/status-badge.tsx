import type { DepartmentStatus } from "@/types/department";

interface StatusBadgeProps {
  status: DepartmentStatus;
  label: string;
  surface?: "light" | "photo";
}

const lightToneClasses: Record<DepartmentStatus, string> = {
  active:
    "bg-status-active-bg text-status-active-text border-border-primary-subtle",
  "under-development":
    "bg-status-dev-bg text-status-dev-text border-border-gold-soft",
};

const photoToneClasses: Record<DepartmentStatus, string> = {
  active: "bg-gold text-primary-deep border-gold",
  "under-development":
    "bg-primary-deep/85 text-on-primary border-border-white-soft",
};

export function StatusBadge({
  status,
  label,
  surface = "light",
}: StatusBadgeProps) {
  const toneClass =
    surface === "photo" ? photoToneClasses[status] : lightToneClasses[status];
  const dotClass =
    status === "active"
      ? surface === "photo"
        ? "bg-primary-deep"
        : "bg-status-active-text"
      : surface === "photo"
        ? "bg-gold-bright"
        : "bg-gold-text";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase sm:gap-2 sm:px-3 sm:text-[11px] sm:tracking-[0.14em] ${toneClass}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      {label}
    </span>
  );
}
