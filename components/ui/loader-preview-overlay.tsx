"use client";

import { useEffect } from "react";
import { DepartmentLoader } from "@/components/ui/department-loader";
import { getDepartmentById } from "@/config/departments";

interface LoaderPreviewOverlayProps {
  onClose: () => void;
}

export function LoaderPreviewOverlay({ onClose }: LoaderPreviewOverlayProps) {
  const formation = getDepartmentById("formation");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Route loader preview"
      className="fixed inset-0 z-[var(--z-progress)] flex flex-col bg-page"
    >
      <div className="flex justify-end px-6 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-10 items-center rounded-[var(--radius-sm)] border border-border-strong bg-card px-4 py-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-subtle"
        >
          Close Preview
        </button>
      </div>
      <DepartmentLoader
        title={formation.name}
        subtitle="Opening department portal"
        logo={formation.logo}
        logoAlt={formation.logoAlt}
        logoFit={formation.logoFit}
      />
    </div>
  );
}
