import { BrandHeader } from "@/components/layout/shared/brand-header";
import { getDepartmentById } from "@/config/departments";
import { getFormationHeaderContent } from "@/content/formation/formation-home-content";

export function FormationHeader() {
  const department = getDepartmentById("formation");
  const header = getFormationHeaderContent();

  return (
    <BrandHeader
      brandName={header.departmentName}
      homeHref={department.href}
      logo={department.logo}
      logoAlt={department.logoAlt}
      logoFit={department.logoFit}
      monogram={department.monogram}
      contextLabel={header.statusLabel}
      actionHref={header.backHref}
      actionLabel={header.backLabel}
      actionTransitionTypes={["nav-back"]}
    />
  );
}
