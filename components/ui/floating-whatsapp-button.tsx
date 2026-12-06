import { MessageCircle } from "lucide-react";
import { buildWhatsAppHref } from "@/config/site";

interface FloatingWhatsAppButtonProps {
  message?: string;
}

const DEFAULT_MESSAGE =
  "Hello Paradise Promises, I would like to discuss Saudi company formation.";

/** Persistent click-to-chat WhatsApp trigger cleared cleanly above ThemePreviewBar. */
export function FloatingWhatsAppButton({
  message = DEFAULT_MESSAGE,
}: FloatingWhatsAppButtonProps) {
  const href = buildWhatsAppHref(message, "formation");
  if (!href.startsWith("https://")) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paradise Formations on WhatsApp"
      className="fixed end-4 bottom-20 z-[var(--z-header)] inline-flex min-h-11 items-center gap-2.5 rounded-[var(--radius-pill)] border border-gold bg-primary px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-on-primary uppercase shadow-[var(--shadow-panel)] transition-[transform,background-color] duration-[var(--duration-fast)] hover:-translate-y-0.5 hover:bg-primary-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 print:hidden"
    >
      <MessageCircle className="h-4 w-4 text-gold-bright" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
