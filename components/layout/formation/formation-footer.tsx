import { BrandFooter } from "@/components/layout/shared/brand-footer";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";

export function FormationFooter() {
  const department = getDepartmentById("formation");

  return (
    <BrandFooter
      brandName={department.name}
      copyrightYear={siteConfig.copyrightYear}
      marketLabel={siteConfig.marketLabel}
      links={[
        { label: siteConfig.brandName, href: "/" },
        { label: department.name, href: department.href },
      ]}
    />
  );
}
