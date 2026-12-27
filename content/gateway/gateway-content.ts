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
    "Private Umrah transfers, airport pickups, Makkah–Madinah inter-city travel, Haramain rail pickups, and curated Ziyarat across Saudi Arabia.",
  third:
    "Shirka Daman Almaladh corporate division. Dedicated portal currently in development.",
} as const;

const gatewayCtas = {
  formation: "Enter Paradise Formations",
  travel: "Enter Travels & Tours",
  third: "View Portal Status",
} as const;

export function getGatewayContent(): GatewayContent {
  return {
    eyebrow: `${siteConfig.groupName} · Kingdom of ${siteConfig.marketLabel}`,
    headingLead: "One Corporate Group.",
    headingAccent: "Three Dedicated Divisions.",
    summary:
      "Select a division to open its dedicated portal. Paradise Formations and Travels & Tours are active.",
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
