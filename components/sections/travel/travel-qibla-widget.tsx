"use client";

import { useState } from "react";
import { Compass } from "lucide-react";

const CITIES = [
  { id: "madinah", name: "Madinah al-Munawwarah", lat: 24.4672, lon: 39.6111 },
  { id: "jeddah", name: "Jeddah", lat: 21.4858, lon: 39.1925 },
  { id: "riyadh", name: "Riyadh", lat: 24.7136, lon: 46.6753 },
  { id: "lahore", name: "Lahore, Pakistan", lat: 31.5204, lon: 74.3587 },
  { id: "karachi", name: "Karachi, Pakistan", lat: 24.8607, lon: 67.0011 },
  { id: "islamabad", name: "Islamabad, Pakistan", lat: 33.6844, lon: 73.0479 },
  { id: "london", name: "London, UK", lat: 51.5072, lon: -0.1276 },
  { id: "dubai", name: "Dubai, UAE", lat: 25.2048, lon: 55.2708 },
] as const;

const KAABA_LAT = (21.4225 * Math.PI) / 180;
const KAABA_LON = (39.8262 * Math.PI) / 180;

function computeBearing(latDeg: number, lonDeg: number): number {
  const lat = (latDeg * Math.PI) / 180;
  const dLon = KAABA_LON - (lonDeg * Math.PI) / 180;
  const y = Math.sin(dLon) * Math.cos(KAABA_LAT);
  const x =
    Math.cos(lat) * Math.sin(KAABA_LAT) -
    Math.sin(lat) * Math.cos(KAABA_LAT) * Math.cos(dLon);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function TravelQiblaWidget() {
  const [cityId, setCityId] = useState<string>(CITIES[0].id);
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const bearing = Math.round(computeBearing(city.lat, city.lon));

  return (
    <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 text-gold-text">
        <Compass className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] uppercase">
          Geodesic Kaaba Bearing (True North)
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
        <div className="space-y-3 sm:col-span-7">
          <label className="block space-y-1.5">
            <span className="block font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
              Select City
            </span>
            <select
              value={city.id}
              onChange={(e) => setCityId(e.target.value)}
              className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-card px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
            >
              {CITIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <p className="font-serif text-3xl font-semibold text-primary">
            {bearing}° from True North
          </p>
        </div>

        <div className="flex justify-center sm:col-span-5">
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-2 border-gold bg-card shadow-[var(--shadow-card)]">
            <span className="absolute top-2 font-mono text-[10px] font-semibold text-ink-muted">
              N
            </span>
            <div
              style={{ transform: `rotate(${bearing}deg)` }}
              className="h-24 w-1 rounded-full bg-linear-to-t from-border-subtle via-primary to-gold transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
