"use client";

import { useState } from "react";
import { TravelBoardingStub } from "@/components/sections/travel/travel-boarding-stub";
import { buildWhatsAppHref, siteConfig } from "@/config/site";
import type { TravelBoardingPassData } from "@/types/travel";

interface TravelBoardingPassProps {
  data: TravelBoardingPassData;
}

const SELECT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-border-strong bg-page/70 px-3 py-2.5 text-sm font-medium text-ink focus:border-primary focus:outline-none";

/** Perforated ivory-and-gold Private Chauffeur Boarding Pass with live WhatsApp quote builder. */
export function TravelBoardingPass({ data }: TravelBoardingPassProps) {
  const [presetId, setPresetId] = useState(data.presets[0]?.id ?? "");
  const [pickup, setPickup] = useState(data.presets[0]?.defaultPickup ?? data.pickups[0]);
  const [destination, setDestination] = useState(
    data.presets[0]?.defaultDestination ?? data.destinations[0]
  );
  const [vehicle, setVehicle] = useState(data.vehicles[0]);

  const activePreset =
    data.presets.find((item) => item.id === presetId) ?? data.presets[0];

  function handlePresetSelect(id: string) {
    const matched = data.presets.find((item) => item.id === id);
    if (!matched) return;
    setPresetId(matched.id);
    setPickup(matched.defaultPickup);
    setDestination(matched.defaultDestination);
  }

  const fields = [
    { label: "Pickup Location", value: pickup, options: data.pickups, onChange: setPickup },
    {
      label: "Destination / Circuit",
      value: destination,
      options: data.destinations,
      onChange: setDestination,
    },
    { label: "Vehicle Class", value: vehicle, options: data.vehicles, onChange: setVehicle },
  ] as const;

  const prefill = [
    "Assalam-o-Alaikum Paradise Promises Travels & Tours,",
    `Pass Selection: ${activePreset?.label ?? "Private Transfer"}`,
    `Pickup: ${pickup}`,
    `Destination / Circuit: ${destination}`,
    `Vehicle Class: ${vehicle}`,
    "Please issue a private chauffeur quote.",
  ].join("\n");

  const whatsappHref = buildWhatsAppHref(prefill, "travel");

  return (
    <div
      id="boarding-pass"
      className="relative overflow-hidden rounded-[var(--radius-lg)] border border-border-gold-soft bg-card shadow-[var(--shadow-panel)]"
    >
      <div
        data-surface="dark"
        className="flex flex-wrap items-center justify-between gap-2 bg-primary px-6 py-3.5 font-mono text-xs text-on-primary sm:px-9"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-semibold text-gold-bright">{data.headerTitle}</span>
          <span className="text-on-primary-muted">
            CR {siteConfig.commercialRegistrationNumber}
          </span>
        </div>
        <span className="font-semibold text-gold-bright">{data.corridorCode}</span>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-12">
        <div className="relative border-b border-dashed border-gold p-6 sm:p-9 lg:col-span-8 lg:border-e lg:border-b-0">
          <span
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:-top-3 lg:-end-3 lg:h-6 lg:w-6 lg:rounded-full lg:border lg:border-border-gold-soft lg:bg-page"
          />
          <span
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:-bottom-3 lg:-end-3 lg:h-6 lg:w-6 lg:rounded-full lg:border lg:border-border-gold-soft lg:bg-page"
          />

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="text-start">
              <span className="block font-mono text-[11px] tracking-[0.18em] text-gold-text uppercase">
                Corridor Itinerary
              </span>
              <p className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                {activePreset?.itineraryDisplay ?? `${pickup} → ${destination}`}
              </p>
            </div>

            <div role="group" aria-label="Itinerary presets" className="flex flex-wrap gap-2">
              {data.presets.map((preset) => {
                const selected = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handlePresetSelect(preset.id)}
                    className={`min-h-9 rounded-[var(--radius-pill)] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-primary text-on-primary"
                        : "bg-page text-ink-secondary hover:bg-subtle hover:text-primary"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {fields.map((field) => (
              <label key={field.label} className="block text-start">
                <span className="mb-1.5 block font-mono text-[11px] text-ink-muted uppercase">
                  {field.label}
                </span>
                <select
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className={SELECT_CLASS}
                >
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>

        <TravelBoardingStub
          stubEyebrow={data.stubEyebrow}
          stubTitle={data.stubTitle}
          stubDescription={data.stubDescription}
          ctaLabel={data.ctaLabel}
          whatsappHref={whatsappHref}
        />
      </div>
    </div>
  );
}
