import type { StaticImageData } from "next/image";
import abTravelLogo from "@/public/images/travel & tours parnter logo/ab travel & tours.jpeg";
import alBaazTravelLogo from "@/public/images/travel & tours parnter logo/al baad travel & tours.jpeg";
import alMatafTravelLogo from "@/public/images/travel & tours parnter logo/al mataf travel&tours.jpeg";
import alBadarTravelLogo from "@/public/images/travel & tours parnter logo/albadar travel.jpeg";
import barkatAlMadinahLogo from "@/public/images/travel & tours parnter logo/barkat al madinah.jpeg";
import countryClubTravelLogo from "@/public/images/travel & tours parnter logo/country club travel.jpeg";
import sadidTravelsLogo from "@/public/images/travel & tours parnter logo/sadid travels.jpeg";

export interface TravelPartnerLogoItem {
  id: string;
  name: string;
  category: string;
  logo: StaticImageData;
  alt: string;
  trimEdge?: boolean;
}

export const travelPartnerLogos: readonly TravelPartnerLogoItem[] = [
  {
    id: "ab-travel-and-tours",
    name: "AB Travel & Tours",
    category: "Partner Travel Agency",
    logo: abTravelLogo,
    alt: "AB Travel & Tours logo",
  },
  {
    id: "al-baaz-travel-and-tours",
    name: "Al Baaz Travel & Tours",
    category: "Partner Travel Agency",
    logo: alBaazTravelLogo,
    alt: "Al Baaz Travel & Tours logo",
  },
  {
    id: "al-mataf-travels-and-tours",
    name: "Al Mataf Travels & Tours",
    category: "Partner Travel Agency",
    logo: alMatafTravelLogo,
    alt: "Al Mataf Travels & Tours logo",
  },
  {
    id: "al-badar-travel-ltd",
    name: "Al Badar Travel Ltd.",
    category: "Partner Travel Agency",
    logo: alBadarTravelLogo,
    alt: "Al Badar Travel Ltd. logo",
  },
  {
    id: "barkat-al-madinah",
    name: "Barkat Al Madinah Hajj & Umrah",
    category: "Hajj & Umrah Partner",
    logo: barkatAlMadinahLogo,
    alt: "Barkat Al Madinah Hajj & Umrah logo",
  },
  {
    id: "country-club-travel",
    name: "Country Club Travel & Tour (Pvt) Ltd",
    category: "Partner Travel Agency",
    logo: countryClubTravelLogo,
    alt: "Country Club Travel & Tour (Pvt) Ltd logo",
    trimEdge: true,
  },
  {
    id: "sadid-travels",
    name: "Sadid Travels",
    category: "Partner Travel Agency",
    logo: sadidTravelsLogo,
    alt: "Sadid Travels logo",
  },
];
