import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gmcYukonXlImg from "@/public/images/travel/fleet/gmc-yukon-xl.jpg";
import hyundaiStariaImg from "@/public/images/travel/fleet/hyundai-staria.jpg";
import toyotaCamryImg from "@/public/images/travel/fleet/toyota-camry.jpg";
import toyotaHiaceImg from "@/public/images/travel/fleet/toyota-hiace.jpg";

const POPULAR_ROUND_TRIP_VEHICLES = [
  {
    name: "Toyota Camry",
    label: "Couples & Solo Guests",
    href: "/travel/fleet/toyota-camry",
    image: toyotaCamryImg,
    alt: "Pearl white Toyota Camry executive sedan on a sunlit Saudi hotel courtyard",
  },
  {
    name: "Hyundai Staria",
    label: "Umrah Families",
    href: "/travel/fleet/hyundai-staria",
    image: hyundaiStariaImg,
    alt: "Glossy black Hyundai Staria MPV parked on a sunlit Saudi limestone courtyard",
  },
  {
    name: "GMC Yukon XL",
    label: "VIP Families",
    href: "/travel/fleet/gmc-yukon-xl",
    image: gmcYukonXlImg,
    alt: "Glossy black GMC Yukon XL VIP SUV parked on sunlit stone paving",
  },
  {
    name: "Toyota Hiace",
    label: "Extended Groups",
    href: "/travel/fleet/toyota-hiace",
    image: toyotaHiaceImg,
    alt: "Crisp white high-roof Toyota Hiace commuter van on a sunlit Saudi courtyard",
  },
] as const;

export function TravelRoundTripFleetStrip() {
  return (
    <section className="border-t border-border-gold-soft bg-subtle py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">
              Choose Your Vehicle
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Popular Round-Trip Fleet Options
            </h2>
          </div>
          <Link
            href="/travel/fleet"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase hover:text-gold-text"
          >
            <span>Inspect all 14 vehicles</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_ROUND_TRIP_VEHICLES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="group overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft bg-card shadow-[var(--shadow-card)] transition-colors hover:border-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className="p-4">
                <span className="font-mono text-[11px] tracking-[0.12em] text-gold-text uppercase">
                  {item.label}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-primary">
                  {item.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
