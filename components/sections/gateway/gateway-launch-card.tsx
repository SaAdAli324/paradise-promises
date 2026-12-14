"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { triggerGatewayLaunch } from "@/lib/gateway-launch";
import type { DepartmentId } from "@/types/department";

interface GatewayLaunchCardProps {
  departmentId: DepartmentId;
  href: string;
  className: string;
  children: ReactNode;
}

/** Interactive gateway card link that launches an app-style full-screen expansion. */
export function GatewayLaunchCard({
  departmentId,
  href,
  className,
  children,
}: GatewayLaunchCardProps) {
  const router = useRouter();
  const pushTimerRef = useRef(0);

  useEffect(() => {
    return () => window.clearTimeout(pushTimerRef.current);
  }, []);

  function handlePrefetch() {
    router.prefetch(href);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.preventDefault();
    const r = event.currentTarget.getBoundingClientRect();
    triggerGatewayLaunch({
      departmentId,
      href,
      rect: {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      },
    });

    window.clearTimeout(pushTimerRef.current);
    pushTimerRef.current = window.setTimeout(() => router.push(href), 140);
  }

  return (
    <Link
      href={href}
      data-surface="dark"
      onPointerEnter={handlePrefetch}
      onTouchStart={handlePrefetch}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
