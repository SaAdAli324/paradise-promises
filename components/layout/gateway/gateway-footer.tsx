import Link from "next/link";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";

export function GatewayFooter() {
  return (
    <footer className="border-t border-footer-border bg-footer-bg transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="text-start">
          <p className="text-xs font-medium tracking-[0.12em] text-footer-muted uppercase">
            © {siteConfig.copyrightYear} {siteConfig.groupName} · Kingdom of{" "}
            {siteConfig.marketLabel}
          </p>
          <p className="mt-1 text-[10px] tracking-[0.08em] text-footer-muted/75">
            {siteConfig.developerCredit}
          </p>
        </div>

        <nav
          aria-label="Department portals"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {departmentsConfig.map((department) => (
            <Link
              key={department.id}
              href={department.href}
              transitionTypes={["nav-forward"]}
              className="text-xs font-semibold tracking-[0.1em] text-footer-text uppercase transition-colors duration-[var(--duration-fast)] hover:text-footer-link-hover motion-reduce:transition-none"
            >
              {department.shortName}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
