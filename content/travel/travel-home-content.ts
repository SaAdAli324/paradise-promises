import { getDepartmentById } from "@/config/departments";
import type {
  DepartmentHeaderContent,
  UnderDevelopmentContent,
} from "@/types/department";

export function getTravelHeaderContent(): DepartmentHeaderContent {
  const department = getDepartmentById("travel");
  return {
    departmentName: department.name,
    backLabel: "All Departments",
    backHref: "/",
    statusLabel: department.statusLabel,
  };
}

export function getTravelUnderDevelopmentContent(): UnderDevelopmentContent {
  const department = getDepartmentById("travel");
  const formation = getDepartmentById("formation");
  return {
    eyebrow: department.statusLabel,
    heading: department.name,
    summary:
      "This department website is currently under development and will open in a later phase. You can return to the main gateway or open Paradise Formations.",
    primaryCtaLabel: "Return to Department Gateway",
    primaryCtaHref: "/",
    secondaryCtaLabel: `Go to ${formation.name}`,
    secondaryCtaHref: formation.href,
  };
}
