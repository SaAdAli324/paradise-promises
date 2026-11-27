interface SkipLinkProps {
  label?: string;
}

export function SkipLink({ label = "Skip to main content" }: SkipLinkProps) {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[var(--z-skip-link)] focus:rounded-[var(--radius-sm)] focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-primary focus:shadow-lg"
    >
      {label}
    </a>
  );
}
