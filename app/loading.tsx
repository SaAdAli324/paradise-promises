import { DepartmentLoader } from "@/components/ui/department-loader";
import { siteConfig } from "@/config/site";

export default function RootLoading() {
  return (
    <DepartmentLoader
      title={siteConfig.groupName}
      subtitle="Corporate Department Gateway"
      logo={siteConfig.logo}
      logoAlt={siteConfig.logoAlt}
      monogram="PP"
    />
  );
}
