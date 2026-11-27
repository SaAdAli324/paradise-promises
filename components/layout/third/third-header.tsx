import { BrandHeader } from "@/components/layout/shared/brand-header";
import { getDepartmentById } from "@/config/departments";
import { getThirdHeaderContent } from "@/content/third/third-home-content";

export function ThirdHeader() {
  const department = getDepartmentById("third");
  const header = getThirdHeaderContent();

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
