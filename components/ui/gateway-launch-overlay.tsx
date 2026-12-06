"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { getDepartmentById } from "@/config/departments";
import {
  GATEWAY_LAUNCH_EVENT,
  type GatewayLaunchPayload,
} from "@/lib/gateway-launch";

type LaunchPhase = "start" | "expanded" | "exiting";

function buildCardClipPath(rect: GatewayLaunchPayload["rect"]): string {
  const top = Math.max(0, Math.round(rect.top));
  const left = Math.max(0, Math.round(rect.left));
  const right = Math.max(0, Math.round(window.innerWidth - (rect.left + rect.width)));
  const bottom = Math.max(0, Math.round(window.innerHeight - (rect.top + rect.height)));
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`;
}

/** App-icon-style full-screen card expansion overlay for Gateway department launches. */
export function GatewayLaunchOverlay() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const [launch, setLaunch] = useState<GatewayLaunchPayload | null>(null);
  const [phase, setPhase] = useState<LaunchPhase>("start");
  const [startClip, setStartClip] = useState("inset(0px 0px 0px 0px round 12px)");
  const [startOffset, setStartOffset] = useState({ dx: 0, dy: 0 });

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
      setStartClip(buildCardClipPath(payload.rect));
      setStartOffset({
        dx: Math.round(payload.rect.left + payload.rect.width / 2 - window.innerWidth / 2),
        dy: Math.round(payload.rect.top + payload.rect.height / 2 - window.innerHeight / 2),
      });
      setLaunch(payload);
      setPhase("start");

      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setPhase("expanded");
        });
      });

      const startedAt = Date.now();
      const checkReady = () => {
        const elapsed = Date.now() - startedAt;
        const routeArrived =
          pathnameRef.current === payload.href ||
          pathnameRef.current.startsWith(`${payload.href}/`);
        if ((elapsed >= 460 && routeArrived) || elapsed >= 850) {
          setPhase("exiting");
          unmountTimer = window.setTimeout(() => setLaunch(null), 250);
          return;
        }
        pollTimer = window.setTimeout(checkReady, 50);
      };

      pollTimer = window.setTimeout(checkReady, 460);
    };

    window.addEventListener(GATEWAY_LAUNCH_EVENT, handleLaunch);
    return () => {
      window.removeEventListener(GATEWAY_LAUNCH_EVENT, handleLaunch);
      clearTimers();
    };
  }, []);

  if (!launch) {
    return null;
  }

  const department = getDepartmentById(launch.departmentId);
  const isStart = phase === "start";
  const isExiting = phase === "exiting";

  return (
    <div
      aria-hidden="true"
      data-surface="dark"
      style={{
        clipPath: isStart ? startClip : "inset(0px 0px 0px 0px round 0px)",
        transition:
          "clip-path 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`fixed inset-0 z-[var(--z-curtain)] flex items-center justify-center overflow-hidden bg-primary-deep ${
        isExiting
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "pointer-events-auto scale-100 opacity-100"
      }`}
    >
      <Image
        src={department.showcaseImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />
      <div className="pp-panel-scrim absolute inset-0" />

      <div
        style={{
          transform: isStart
            ? `translate3d(${startOffset.dx}px, ${startOffset.dy}px, 0) scale(0.88)`
            : "translate3d(0, 0, 0) scale(1)",
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
      <DepartmentSeal
          logo={department.logo} alt={department.logoAlt}
          logoFit={department.logoFit} monogram={department.monogram}
          size="lg" motion="none" preload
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
