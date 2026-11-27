import { getDepartmentById } from "@/config/departments";
import type {
  DepartmentHeaderContent,
  FormationHomeContent,
} from "@/types/department";

export function getFormationHeaderContent(): DepartmentHeaderContent {
  const department = getDepartmentById("formation");
  return {
    departmentName: department.name,
    backLabel: "All Departments",
    backHref: "/",
    statusLabel: department.statusLabel,
  };
}

export function getFormationHomeContent(): FormationHomeContent {
  return {
    eyebrow: "Saudi Arabia Company Formation Division",
    heading: "Paradise Formations",
    summary:
      "Dedicated corporate formation portal for Pakistani and international owners establishing businesses in Saudi Arabia.",
    scopeNote:
      "Department portal initialized. Formation service pages, license guides, and consultation forms will be built here next.",
    backLabel: "Return to Department Gateway",
    backHref: "/",
  };
}
