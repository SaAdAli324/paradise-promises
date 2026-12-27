import {
  Accessibility,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Car,
  Clock,
  Compass,
  HeartHandshake,
  Luggage,
  MapPin,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideProps,
} from "lucide-react";
import type { TravelIconKey } from "@/types/travel";

const TRAVEL_ICON_MAP = {
  plane: Plane,
  route: Route,
  car: Car,
  compass: Compass,
  users: Users,
  wheelchair: Accessibility,
  clock: Clock,
  shield: ShieldCheck,
  mapPin: MapPin,
  sparkles: Sparkles,
  bookOpen: BookOpen,
  calendar: Calendar,
  briefcase: Briefcase,
  luggage: Luggage,
  heart: HeartHandshake,
  building: Building2,
} as const;

interface TravelIconProps extends LucideProps {
  name: TravelIconKey;
}

export function TravelIcon({ name, ...props }: TravelIconProps) {
  const Icon = TRAVEL_ICON_MAP[name];
  return <Icon aria-hidden="true" {...props} />;
}
