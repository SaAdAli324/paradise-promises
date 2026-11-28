import type { FormationNavigationData } from "@/types/formation";

// Structure-only navigation placeholders — replace TODO items once final routes & copy are confirmed.
const formationNavigation: FormationNavigationData = {
  topBarCtaLabel: "[TODO: Book Consultation]",
  topBarCtaHref: "/formation#consultation",
  gatewayReturnLabel: "All Departments",
  gatewayReturnHref: "/",
  headerCtaLabel: "[TODO: Book Consultation]",
  headerCtaHref: "/formation#consultation",
  primaryLinks: [
    { label: "Home", href: "/formation" },
    { label: "About Us", href: "/formation/about" },
    { label: "Pricing", href: "/formation/pricing" },
    { label: "Our Clients", href: "/formation/clients" },
    { label: "Gallery", href: "/formation/gallery" },
    { label: "Blog", href: "/formation/blog" },
  ],
  servicesDropdown: {
    id: "services",
    label: "Services",
    items: [
      { label: "[TODO: Service 01]", href: "/formation/services/service-01" },
      { label: "[TODO: Service 02]", href: "/formation/services/service-02" },
      { label: "[TODO: Service 03]", href: "/formation/services/service-03" },
      { label: "[TODO: Service 04]", href: "/formation/services/service-04" },
      { label: "[TODO: Service 05]", href: "/formation/services/service-05" },
      { label: "[TODO: Service 06]", href: "/formation/services/service-06" },
    ],
  },
  licensesDropdown: {
    id: "licenses",
    label: "License",
    items: [
      { label: "[TODO: License Type 01]", href: "/formation/licenses/license-01" },
      { label: "[TODO: License Type 02]", href: "/formation/licenses/license-02" },
      { label: "[TODO: License Type 03]", href: "/formation/licenses/license-03" },
      { label: "[TODO: License Type 04]", href: "/formation/licenses/license-04" },
    ],
  },
  footerTagline:
    "[TODO: Verified 1–2 line corporate tagline for Paradise Formations in Saudi Arabia.]",
  footerLicenseHeading: "Licenses",
  footerServicesHeading: "Services",
  footerContactHeading: "Contact",
  footerCopyrightNote:
    "[TODO: Optional CR / legal registration note from client]",
};

export function getFormationNavigationData(): FormationNavigationData {
  return formationNavigation;
}
