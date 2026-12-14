"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { getDepartmentById } from "@/config/departments";
import {
  GATEWAY_LAUNCH_EVENT,
  type GatewayLaunchPayload,
} from "@/lib/gateway-launch";

type LaunchPhase = "start" | "expanded" | "exiting";

interface LaunchVisualState {
  payload: GatewayLaunchPayload;
  surfaceTransform: string;
  contentOffset: { dx: number; dy: number };
}

function computeLaunchTransforms(rect: GatewayLaunchPayload["rect"]): {
  surfaceTransform: string;
  contentOffset: { dx: number; dy: number };
} {
  const vw = Math.max(window.innerWidth, 1);
  const vh = Math.max(window.innerHeight, 1);
  const sx = Math.max(rect.width / vw, 0.12).toFixed(4);
  const sy = Math.max(rect.height / vh, 0.12).toFixed(4);
  return {
    surfaceTransform: `translate3d(${Math.round(rect.left)}px, ${Math.round(rect.top)}px, 0) scale(${sx}, ${sy})`,
    contentOffset: {
      dx: Math.round(rect.left + rect.width / 2 - vw / 2),
      dy: Math.round(rect.top + rect.height / 2 - vh / 2),
    },
  };
}

/** Pure GPU transform full-screen card expansion overlay for Gateway department launches. */
export function GatewayLaunchOverlay() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const [active, setActive] = useState<LaunchVisualState | null>(null);
  const [phase, setPhase] = useState<LaunchPhase>("start");

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let pollTimer = 0;
    let unmountTimer = 0;

    const clearTimers = () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(pollTimer);
      window.clearTimeout(unmountTimer);
    };

    const handleLaunch = (event: Event) => {
      const payload = (event as CustomEvent<GatewayLaunchPayload>).detail;
      if (!payload) return;

      clearTimers();
      const { surfaceTransform, contentOffset } = computeLaunchTransforms(payload.rect);
      setActive({ payload, surfaceTransform, contentOffset });
      setPhase("start");

      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setPhase("expanded"));
      });

      const startedAt = Date.now();
      const checkReady = () => {
        const elapsed = Date.now() - startedAt;
        const routeArrived =
          pathnameRef.current === payload.href ||
          pathnameRef.current.startsWith(`${payload.href}/`);
        if ((elapsed >= 360 && routeArrived) || elapsed >= 680) {
          setPhase("exiting");
          unmountTimer = window.setTimeout(() => setActive(null), 210);
          return;
        }
        pollTimer = window.setTimeout(checkReady, 45);
      };

      pollTimer = window.setTimeout(checkReady, 360);
    };

    window.addEventListener(GATEWAY_LAUNCH_EVENT, handleLaunch);
    return () => {
      window.removeEventListener(GATEWAY_LAUNCH_EVENT, handleLaunch);
      clearTimers();
    };
  }, []);

  if (!active) {
    return null;
  }

  const department = getDepartmentById(active.payload.departmentId);
  const isStart = phase === "start";
  const isExiting = phase === "exiting";

  return (
    <div
      aria-hidden="true"
      data-surface="dark"
      className={`fixed inset-0 z-[var(--z-curtain)] flex items-center justify-center overflow-hidden transition-opacity duration-[200ms] ease-[var(--ease-standard)] ${
        isExiting ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
      }`}
    >
      <div
        style={{
          transformOrigin: "0 0",
          transform: isStart ? active.surfaceTransform : "translate3d(0, 0, 0) scale(1, 1)",
          transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="absolute inset-0 border-t-[3px] border-t-gold bg-primary-deep will-change-transform"
      />

      <div
        style={{
          transform: isStart
            ? `translate3d(${active.contentOffset.dx}px, ${active.contentOffset.dy}px, 0) scale(0.88)`
            : "translate3d(0, 0, 0) scale(1)",
          opacity: isStart ? 0.9 : 1,
          transition:
            "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform"
      >
        <DepartmentSeal
          logo={department.logo} alt={department.logoAlt}
          logoFit={department.logoFit} monogram={department.monogram}
          size="lg" motion="none"
        />
        <p className="mt-5 font-serif text-2xl font-semibold tracking-tight text-on-primary sm:text-4xl">
          {department.name}
        </p>
        <p className="mt-2 text-[11px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
          Opening department portal
        </p>
      </div>
    </div>
  );
}
