import type { FormationNavigationData } from "@/types/formation";

const formationNavigation: FormationNavigationData = {
  topBarCtaLabel: "Talk to an advisor",
  topBarCtaHref: "/formation/contact",
  gatewayReturnLabel: "All Departments",
  gatewayReturnHref: "/",
  headerCtaLabel: "Free consultation",
  headerCtaHref: "/formation/contact",
  primaryLinks: [
    { label: "Home", href: "/formation" },
    { label: "About", href: "/formation/about" },
    { label: "Pricing", href: "/formation/pricing" },
    { label: "Packages", href: "/formation/packages" },
    { label: "Clients", href: "/formation/clients" },
    { label: "Gallery", href: "/formation/gallery" },
    { label: "Blog", href: "/formation/blog" },
    { label: "Contact", href: "/formation/contact" },
  ],
  servicesDropdown: {
    id: "services",
    label: "Services",
    items: [
      { label: "All services overview", href: "/formation/services" },
      {
        label: "Company formation",
        href: "/formation/services/company-formation",
      },
      { label: "LLC formation", href: "/formation/services/llc-formation" },
      {
        label: "Registration of business activities",
        href: "/formation/services/registration-of-business-activities",
      },
      { label: "Business setup", href: "/formation/services/business-setup" },
      { label: "PRO services", href: "/formation/services/pro-services" },
      { label: "HR services", href: "/formation/services/hr-services" },
      {
        label: "Bank account opening",
        href: "/formation/services/bank-account-opening",
      },
      {
        label: "Accountancy and bookkeeping",
        href: "/formation/services/accountancy-and-bookkeeping",
      },
      {
        label: "Payroll assistance",
        href: "/formation/services/payroll-assistance",
      },
      {
        label: "Compliance services",
        href: "/formation/services/compliance-services",
      },
      {
        label: "Corporate services",
        href: "/formation/services/corporate-services",
      },
      {
        label: "Interim general manager",
        href: "/formation/services/interim-general-manager",
      },
      {
        label: "Transport license",
        href: "/formation/services/transport-license",
      },
      { label: "Real estate", href: "/formation/services/real-estate" },
      { label: "Balady license", href: "/formation/services/balady-license" },
      { label: "Travel & tour", href: "/formation/services/travel-and-tour" },
    ],
  },
  licensesDropdown: {
    id: "licenses",
    label: "Licenses",
    items: [
      { label: "All licenses overview", href: "/formation/licenses" },
      {
        label: "MISA license",
        href: "/formation/licenses/misa-investment-license",
      },
      {
        label: "Services license",
        href: "/formation/licenses/services-license",
      },
      { label: "Trading license", href: "/formation/licenses/trading-license" },
      {
        label: "Entrepreneur license",
        href: "/formation/licenses/entrepreneurial-license",
      },
      {
        label: "Professional license",
        href: "/formation/licenses/professional-license",
      },
      { label: "Mining license", href: "/formation/licenses/mining-license" },
      {
        label: "Industrial license",
        href: "/formation/licenses/industrial-license",
      },
      {
        label: "Real estate license",
        href: "/formation/licenses/real-estate-license",
      },
      {
        label: "Agricultural license",
        href: "/formation/licenses/agricultural-license",
      },
      { label: "TGA license", href: "/formation/licenses/tga-license" },
    ],
  },
  footerTagline:
    "Practical company formation, MISA licensing, and corporate compliance support for Pakistani and international business owners establishing operations in Saudi Arabia.",
  footerLicenseHeading: "Licenses",
  footerServicesHeading: "Services",
  footerContactHeading: "Contact",
  footerLegalLinks: [
    { label: "Privacy policy", href: "/formation/privacy-policy" },
    { label: "Terms of use", href: "/formation/terms-of-use" },
  ],
};

export function getFormationNavigationData(): FormationNavigationData {
  return formationNavigation;
}
