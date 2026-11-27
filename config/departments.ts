import formationShowcase from "@/public/images/gateway/formations-riyadh.jpg";
import travelShowcase from "@/public/images/gateway/travels-saudi.jpg";
import almaladhShowcase from "@/public/images/gateway/almaladh-corporate.jpg";
import formationLogo from "@/public/paradise formation logo/WhatsApp Image 2026-11-25 at 5.09.05 PM.jpeg";
import shirkaLogo from "@/public/shirka daman almaladh logo/WhatsApp Image 2026-11-25 at 5.14.07 PM.jpeg";
import type { DepartmentConfig, DepartmentId } from "@/types/department";

export const departmentsConfig: readonly DepartmentConfig[] = [
  {
    id: "formation",
    indexLabel: "01",
    name: "Paradise Formations",
    shortName: "Paradise Formations",
    href: "/formation",
    status: "active",
    statusLabel: "Active Portal",
    logo: formationLogo,
    logoAlt: "Paradise Formations circular gold crest",
    logoFit: "zoom",
    showcaseImage: formationShowcase,
    showcaseImageAlt:
      "Modern Riyadh financial district skyscrapers bathed in late-afternoon sunlight",
  },
  {
    id: "travel",
    indexLabel: "02",
    name: "Paradise Promises Travels and Tours",
    shortName: "Travels & Tours",
    href: "/travel",
    status: "under-development",
    statusLabel: "Under Development",
    logo: shirkaLogo,
    logoAlt:
      "Paradise Promises Travels and Tours circular gold crest with aircraft",
    logoFit: "standard",
    showcaseImage: travelShowcase,
    showcaseImageAlt:
      "Golden Saudi sandstone cliffs and desert horizon at dusk beneath a clear sky",
  },
  {
    id: "third",
    indexLabel: "03",
    name: "Shirka Daman Almaladh",
    shortName: "Shirka Daman Almaladh",
    arabicName: "شركة ضمان الملاذ",
    monogram: "SDA",
    href: "/shirka-daman-almaladh",
    status: "under-development",
    statusLabel: "Under Development",
    logo: shirkaLogo,
    logoAlt: "Shirka Daman Almaladh circular gold crest",
    logoFit: "standard",
    showcaseImage: almaladhShowcase,
    showcaseImageAlt:
      "Contemporary Saudi limestone corporate colonnade with date palms and reflecting pool",
  },
] as const;

export function getDepartmentById(id: DepartmentId): DepartmentConfig {
  const department = departmentsConfig.find((item) => item.id === id);
  if (!department) {
    throw new Error(`Missing department configuration for id: ${id}`);
  }
  return department;
}
