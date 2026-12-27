import type { StaticImageData } from "next/image";
import madinahReceptionPhoto from "@/public/images/gallery/WhatsApp Image 2026-12-13 at 6.17.24 PM.jpeg";
import madinahExecutivePhoto from "@/public/images/gallery/WhatsApp Image 2026-12-13 at 6.17.26 PM.jpeg";
import anabiyaMemonPhoto from "@/public/images/Team/Anabiya memon - operational & advisory manager.jpeg";
import munazzaMehmoodPhoto from "@/public/images/Team/munazza mehmood- corporate business manager.jpeg";
import salmanIqbalMemonPhoto from "@/public/images/Team/Salman iqbal memon -ceo.jpeg";

export interface GroupTeamMember {
  id: string;
  name: string;
  role: string;
  travelBio: string;
  photo: StaticImageData;
  photoAlt: string;
}

export const groupLeadershipTeam: readonly GroupTeamMember[] = [
  {
    id: "salman-iqbal-memon",
    name: "Salman Iqbal Memon",
    role: "Chief Executive Officer (CEO)",
    travelBio:
      "Leads Paradise Promises Group's operations across Saudi Arabia and Pakistan, overseeing service reliability, fleet standards, and agency partnerships.",
    photo: salmanIqbalMemonPhoto,
    photoAlt: "Salman Iqbal Memon — Chief Executive Officer",
  },
  {
    id: "anabiya-memon",
    name: "Anabiya Memon",
    role: "Operational & Advisory Manager",
    travelBio:
      "Coordinates client onboarding, itinerary confirmations, pilgrim assistance requests, and multi-leg scheduling across Makkah and Madinah.",
    photo: anabiyaMemonPhoto,
    photoAlt: "Anabiya Memon — Operational and Advisory Manager",
  },
  {
    id: "munazza-mehmood",
    name: "Munazza Mehmood",
    role: "Corporate Business Manager",
    travelBio:
      "Manages B2B travel agency allocations, corporate delegations, group transport agreements, and client account coordination.",
    photo: munazzaMehmoodPhoto,
    photoAlt: "Munazza Mehmood — Corporate Business Manager",
  },
];

export const groupOfficeMedia = {
  madinahReception: {
    image: madinahReceptionPhoto,
    alt: "Paradise Promises Madinah office reception lounge featuring backlit gold emblem and client seating",
  },
  madinahExecutive: {
    image: madinahExecutivePhoto,
    alt: "Executive desk inside the Paradise Promises Madinah office",
  },
} as const;
