import type { StaticImageData } from "next/image";
import heroAbout from "@/public/images/travel/heroes/hero-about.jpg";
import heroContact from "@/public/images/travel/heroes/hero-contact.jpg";
import heroFleet from "@/public/images/travel/heroes/hero-fleet.jpg";
import heroPartnersInfo from "@/public/images/travel/heroes/hero-partners-info.jpg";
import heroRoutes from "@/public/images/travel/heroes/hero-routes.jpg";
import heroServices from "@/public/images/travel/heroes/hero-services.jpg";
import heroZiyaratGuide from "@/public/images/travel/heroes/hero-ziyarat-guide.jpg";

export type TravelNavCategoryKey =
  | "services"
  | "fleet"
  | "ziyaratGuide"
  | "about"
  | "partnersInfo"
  | "routes"
  | "contact";

/** One dedicated widescreen daylight hero per main Travel navigation category (shared by each category's sub-pages). */
export const travelCategoryHeroes: Record<TravelNavCategoryKey, StaticImageData> = {
  services: heroServices,
  fleet: heroFleet,
  ziyaratGuide: heroZiyaratGuide,
  about: heroAbout,
  partnersInfo: heroPartnersInfo,
  routes: heroRoutes,
  contact: heroContact,
};
