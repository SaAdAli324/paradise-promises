import { ActionLink } from "@/components/ui/action-link";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center bg-page px-5 py-16 text-ink sm:px-8"
    >
      <div className="w-full max-w-xl rounded-[var(--radius-md)] border border-border-subtle bg-card p-8 text-start shadow-[var(--shadow-card)] sm:p-10">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          The requested page could not be found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Return to the Paradise Promises gateway to choose a department portal.
        </p>
        <div className="mt-7">
          <ActionLink href="/" variant="primary" transitionTypes={["nav-back"]}>
            Return to Department Gateway
          </ActionLink>
        </div>
      </div>
    </main>
  );
}
