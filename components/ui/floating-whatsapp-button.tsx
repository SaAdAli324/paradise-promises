import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { DepartmentId } from "@/types/department";

interface FloatingWhatsAppButtonProps {
  message?: string;
  departmentId?: DepartmentId;
  ariaLabel?: string;
}

const DEFAULT_MESSAGE =
  "Hello Paradise Promises, I would like to discuss Saudi company formation.";

/** Icon-only circular WhatsApp button with GPU wave ripple animation. */
export function FloatingWhatsAppButton({
  message = DEFAULT_MESSAGE,
  departmentId = "formation",
  ariaLabel = "Chat with Paradise Formations on WhatsApp",
}: FloatingWhatsAppButtonProps) {
  const href = buildWhatsAppHref(message, departmentId);
  if (!href.startsWith("https://")) {
    return null;
  }

  return (
    <div className="fixed end-4 bottom-6 z-[var(--z-header)] print:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title="Chat on WhatsApp"
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-[var(--shadow-panel)] transition-[transform,background-color] duration-[var(--duration-fast)] hover:-translate-y-0.5 hover:bg-primary-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <span
          aria-hidden="true"
          className="pp-whatsapp-wave pointer-events-none absolute inset-0 rounded-full border-2 border-primary/55"
        />
        <span
          aria-hidden="true"
          className="pp-whatsapp-wave pp-whatsapp-wave-delayed pointer-events-none absolute inset-0 rounded-full border-2 border-primary/35"
        />
        <BrandIcon name="whatsapp" className="relative z-10 h-7 w-7 text-on-primary" />
      </a>
    </div>
  );
}
