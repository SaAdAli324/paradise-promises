import { departmentsConfig, getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import type { DepartmentHeaderContent, GatewayContent } from "@/types/department";

const gatewayCategories = {
  formation: "Company Formation · Saudi Arabia",
  travel: "Travel & Tours",
  third: "Corporate Division",
} as const;

const gatewayDescriptions = {
  formation:
    "Saudi company setup, licensing, and corporate structuring for Pakistani and international business owners.",
  travel:
    "Travel and tour services division under Paradise Promises. Dedicated portal currently in development.",
  third:
    "Shirka Daman Almaladh corporate division. Dedicated portal currently in development.",
} as const;

const gatewayCtas = {
  formation: "Enter Paradise Formations",
  travel: "View Portal Status",
  third: "View Portal Status",
} as const;

export function getGatewayContent(): GatewayContent {
  return {
    eyebrow: `${siteConfig.groupName} · Kingdom of ${siteConfig.marketLabel}`,
    headingLead: "One Corporate Group.",
    headingAccent: "Three Dedicated Divisions.",
    summary:
      "Select a division to open its dedicated portal. Paradise Formations is active first.",
    cards: departmentsConfig.map((department) => ({
      department,
      categoryLabel: gatewayCategories[department.id],
      description: gatewayDescriptions[department.id],
      ctaLabel: gatewayCtas[department.id],
    })),
  };
}

export function getGatewayHeaderMeta(): DepartmentHeaderContent {
  const formation = getDepartmentById("formation");
  return {
    departmentName: siteConfig.groupName,
    backLabel: formation.shortName,
    backHref: formation.href,
    statusLabel: `Kingdom of ${siteConfig.marketLabel}`,
  };
}
