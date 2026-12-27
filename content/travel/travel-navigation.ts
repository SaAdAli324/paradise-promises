import type { TravelNavigationData } from "@/types/travel";

const travelNavigationData: TravelNavigationData = {
  primaryLinks: [
    { label: "Home", href: "/travel" },
    { label: "All Routes", href: "/travel/routes" },
    { label: "Contact", href: "/travel/contact" },
  ],
  dropdowns: [
    {
      id: "services",
      label: "Services",
      overviewHref: "/travel/services",
      wide: true,
      sections: [
        {
          heading: "Core Transfers",
          items: [
            {
              label: "Airport Pick & Drop",
              href: "/travel/services/airport-transfers",
              description: "Jeddah (JED) & Madinah (MED) arrivals and departures",
            },
            {
              label: "Inter-City Transfers",
              href: "/travel/services/inter-city-transfers",
              description: "Private Makkah, Madinah & Jeddah hotel-to-hotel rides",
            },
            {
              label: "Local & Train Station Transfers",
              href: "/travel/services/local-transfers",
              description: "Haramain Rail stations, malls & city-wide pickups",
            },
            {
              label: "Round-Trip Umrah Packages",
              href: "/travel/round-trips",
              description: "Complete multi-city Round Trip A, B, C & custom plans",
            },
          ],
        },
        {
          heading: "Tours & Pilgrim Support",
          items: [
            {
              label: "Ziyarat & Sightseeing Tours",
              href: "/travel/services/ziyarat-sightseeing-tours",
              description: "Makkah, Madinah, Taif, Badr & Jeddah private tours",
            },
            {
              label: "Other Pilgrim Services",
              href: "/travel/services/pilgrim-services",
              description: "Umrah guides, wheelchair assistance, child seats & add-ons",
            },
            {
              label: "City-Wise Services",
              href: "/travel/cities",
              description: "Dedicated transport coverage across every Saudi hub",
            },
            {
              label: "See All Services",
              href: "/travel/services",
              description: "Full directory of ground transport and hospitality options",
            },
          ],
        },
      ],
    },
    {
      id: "fleet",
      label: "Our Fleet",
      overviewHref: "/travel/fleet",
      wide: true,
      sections: [
        {
          heading: "Sedans & Family Vans",
          items: [
            { label: "Toyota Camry", href: "/travel/fleet/toyota-camry" },
            { label: "Hyundai Sonata", href: "/travel/fleet/hyundai-sonata" },
            { label: "Ford Taurus", href: "/travel/fleet/ford-taurus" },
            { label: "Hyundai Starex", href: "/travel/fleet/hyundai-starex" },
            { label: "Hyundai Staria", href: "/travel/fleet/hyundai-staria" },
          ],
        },
        {
          heading: "VIP SUVs & Group Coaches",
          items: [
            { label: "GMC Yukon XL", href: "/travel/fleet/gmc-yukon-xl" },
            { label: "Chevrolet Suburban", href: "/travel/fleet/chevrolet-suburban" },
            { label: "Toyota Hiace", href: "/travel/fleet/toyota-hiace" },
            { label: "Toyota Coaster", href: "/travel/fleet/toyota-coaster" },
            { label: "Luxury Group Bus", href: "/travel/fleet/luxury-bus" },
          ],
        },
        {
          heading: "Executive Luxury",
          items: [
            { label: "Mercedes-Benz S-Class", href: "/travel/fleet/mercedes-benz-s-class" },
            { label: "BMW 730i", href: "/travel/fleet/bmw-730i" },
            { label: "Audi A6", href: "/travel/fleet/audi-a6" },
            { label: "Audi A4", href: "/travel/fleet/audi-a4" },
            { label: "Compare All Vehicles", href: "/travel/fleet" },
          ],
        },
      ],
    },
    {
      id: "ziyarat-guide",
      label: "Ziyarat & Guide",
      overviewHref: "/travel/ziyarat",
      wide: true,
      sections: [
        {
          heading: "Ziyarat & Sightseeing",
          items: [
            { label: "Makkah Ziyarat Places", href: "/travel/ziyarat/makkah" },
            { label: "Madinah Ziyarat Places", href: "/travel/ziyarat/madinah" },
            { label: "Taif Sightseeing & Ziyarat", href: "/travel/ziyarat/taif" },
            { label: "Badr Historical Ziyarat", href: "/travel/ziyarat/badr" },
            { label: "Places to Visit in Makkah", href: "/travel/ziyarat/places-in-makkah" },
          ],
        },
        {
          heading: "Pilgrim Resources",
          items: [
            { label: "Duas & Supplications", href: "/travel/guide/duas" },
            { label: "Makkah & Madinah Prayer Times", href: "/travel/guide/prayer-times" },
            { label: "Islamic Hijri Calendar", href: "/travel/guide/hijri-calendar" },
            { label: "Qibla Direction", href: "/travel/guide/qibla-direction" },
            { label: "SAR Currency Converter", href: "/travel/guide/currency-converter" },
            { label: "Makkah & Madinah Weather", href: "/travel/guide/weather" },
          ],
        },
      ],
    },
    {
      id: "about",
      label: "About Us",
      overviewHref: "/travel/about",
      sections: [
        {
          items: [
            { label: "About Overview", href: "/travel/about" },
            { label: "Who We Are", href: "/travel/about/who-we-are" },
            { label: "Why Choose Us", href: "/travel/about/why-choose-us" },
            { label: "CEO's Message", href: "/travel/about/ceos-message" },
            { label: "Mission & Vision", href: "/travel/about/mission-vision" },
            { label: "Our Drivers & Standards", href: "/travel/about/our-drivers" },
            { label: "Customer Support", href: "/travel/about/customer-support" },
            { label: "Values, Quality & Integrity", href: "/travel/about/values-quality" },
          ],
        },
      ],
    },
    {
      id: "partners",
      label: "Partners & Info",
      overviewHref: "/travel/partners",
      sections: [
        {
          items: [
            { label: "For Travel Agents (B2B)", href: "/travel/partners" },
            { label: "Partner Terms & Conditions", href: "/travel/partners/terms" },
            { label: "Client Reviews", href: "/travel/reviews" },
            { label: "FAQs", href: "/travel/faq" },
            { label: "Privacy Policy", href: "/travel/privacy-policy" },
            { label: "Refund Policy", href: "/travel/refund-policy" },
          ],
        },
      ],
    },
  ],
  headerCtaLabel: "Book Transfer",
  headerCtaHref: "/travel/contact",
  topBarCtaLabel: "WhatsApp Booking Desk",
  topBarCtaPrefill:
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to request a quote for private transport in Saudi Arabia.",
  gatewayReturnLabel: "Switch Department",
  gatewayReturnHref: "/",
  footerTagline:
    "Private Umrah transfers, airport pickups, intercity travel, and guided Ziyarat tours across Makkah, Madinah, Jeddah, Taif, and Badr—operated by Paradise Promises Group from Madinah, Saudi Arabia.",
  footerColumns: [
    {
      title: "Transport Services",
      links: [
        { label: "Airport Pick & Drop", href: "/travel/services/airport-transfers" },
        { label: "Inter-City Transfers", href: "/travel/services/inter-city-transfers" },
        { label: "Round-Trip Umrah Packages", href: "/travel/round-trips" },
        { label: "Local & Train Transfers", href: "/travel/services/local-transfers" },
        { label: "Ziyarat & Sightseeing", href: "/travel/services/ziyarat-sightseeing-tours" },
        { label: "Umrah Guides & Wheelchair", href: "/travel/services/pilgrim-services" },
      ],
    },
    {
      title: "Popular Fleet",
      links: [
        { label: "Toyota Camry & Sedans", href: "/travel/fleet/toyota-camry" },
        { label: "Hyundai Staria & Starex", href: "/travel/fleet/hyundai-staria" },
        { label: "GMC Yukon XL & Suburban", href: "/travel/fleet/gmc-yukon-xl" },
        { label: "Toyota Hiace & Coaster", href: "/travel/fleet/toyota-hiace" },
        { label: "Mercedes S-Class & BMW", href: "/travel/fleet/mercedes-benz-s-class" },
        { label: "View Full Fleet", href: "/travel/fleet" },
      ],
    },
    {
      title: "Ziyarat & Company",
      links: [
        { label: "Makkah & Madinah Ziyarat", href: "/travel/ziyarat" },
        { label: "All Routes Directory", href: "/travel/routes" },
        { label: "Pilgrim Guide & Duas", href: "/travel/guide/duas" },
        { label: "For Travel Agents (B2B)", href: "/travel/partners" },
        { label: "Client Reviews", href: "/travel/reviews" },
        { label: "About Us & FAQs", href: "/travel/about" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/travel/privacy-policy" },
    { label: "Refund Policy", href: "/travel/refund-policy" },
    { label: "Partner Terms", href: "/travel/partners/terms" },
    { label: "Group Gateway", href: "/" },
  ],
};

export function getTravelNavigationData(): TravelNavigationData {
  return travelNavigationData;
}
