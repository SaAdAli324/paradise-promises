import { DepartmentLoader } from "@/components/ui/department-loader";
import { getDepartmentById } from "@/config/departments";

export default function FormationLoading() {
  const department = getDepartmentById("formation");

  return (
    <DepartmentLoader
      title={department.name}
      subtitle="Opening department portal"
      logo={department.logo}
      logoAlt={department.logoAlt}
      logoFit={department.logoFit}
      monogram={department.monogram}
    />
  );
}
