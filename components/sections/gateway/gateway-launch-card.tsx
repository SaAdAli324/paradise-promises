"use client";

import type { MouseEvent, ReactNode } from "react";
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
    router.push(href);
  }

  return (
    <Link
      href={href}
      data-surface="dark"
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
