"use client";

import { usePathname } from "next/navigation";
import { DepartmentLoader } from "@/components/ui/department-loader";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";

function resolveLoaderContext(pathname: string) {
  const matched = departmentsConfig.find(
    (department) =>
      pathname === department.href || pathname.startsWith(`${department.href}/`)
  );

  if (matched) {
    return {
      title: matched.name,
      subtitle: "Opening department portal",
      logo: matched.logo,
      logoAlt: matched.logoAlt,
      logoFit: matched.logoFit,
      monogram: matched.monogram ?? "PP",
    };
  }

  return {
    title: siteConfig.brandName,
    subtitle: "Corporate Department Gateway",
    logo: siteConfig.logo,
    logoAlt: siteConfig.logoAlt,
    logoFit: "standard" as const,
    monogram: "PP",
  };
}

export function RouteTransitionLoader() {
  const pathname = usePathname();
  const context = resolveLoaderContext(pathname);

  return (
    <div
      key={pathname}
      className="pp-nav-curtain fixed inset-0 z-[var(--z-curtain)] flex flex-col bg-page"
    >
      <DepartmentLoader
        title={context.title}
        subtitle={context.subtitle}
        logo={context.logo}
        logoAlt={context.logoAlt}
        logoFit={context.logoFit}
        monogram={context.monogram}
      />
    </div>
  );
}
