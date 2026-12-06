"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DepartmentLoader } from "@/components/ui/department-loader";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { consumeCardLaunchSuppression } from "@/lib/gateway-launch";

type DepartmentBucket = "gateway" | "formation" | "travel" | "third";

function resolveDepartmentBucket(pathname: string): DepartmentBucket {
  const matched = departmentsConfig.find(
    (department) =>
      pathname === department.href || pathname.startsWith(`${department.href}/`)
  );
  return matched ? matched.id : "gateway";
}

function resolveLoaderContext(bucket: DepartmentBucket) {
  const matched =
    bucket === "gateway"
      ? undefined
      : departmentsConfig.find((department) => department.id === bucket);

  if (matched) {
    return {
      title: matched.name,
      subtitle: "Opening department portal",
      logo: matched.logo,
      logoAlt: matched.logoAlt,
      logoFit: matched.logoFit,
      monogram: matched.monogram ?? "PP",
    };
  }

  return {
    title: siteConfig.groupName,
    subtitle: "Corporate Department Gateway",
    logo: siteConfig.logo,
    logoAlt: siteConfig.logoAlt,
    logoFit: "standard" as const,
    monogram: "PP",
  };
}

/** Shows the branded curtain strictly on cross-department switches and unmounts cleanly. */
export function RouteTransitionLoader() {
  const pathname = usePathname();
  const bucket = resolveDepartmentBucket(pathname);

  const [prevBucket, setPrevBucket] = useState<DepartmentBucket>(bucket);
  const [activeBucket, setActiveBucket] = useState<DepartmentBucket | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  if (bucket !== prevBucket) {
    setPrevBucket(bucket);
    if (!consumeCardLaunchSuppression()) {
      setActiveBucket(bucket);
      setIsExiting(false);
    }
  }

  useEffect(() => {
    if (!activeBucket) {
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const immediateTimer = window.setTimeout(() => {
        setActiveBucket(null);
        setIsExiting(false);
      }, 0);
      return () => window.clearTimeout(immediateTimer);
    }

    const exitTimer = window.setTimeout(() => setIsExiting(true), 420);
    const unmountTimer = window.setTimeout(() => {
      setActiveBucket(null);
      setIsExiting(false);
    }, 680);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [activeBucket]);

  if (!activeBucket) {
    return null;
  }

  const context = resolveLoaderContext(activeBucket);

  return (
    <div
      style={{ viewTransitionName: "pp-route-curtain" }}
      className={`fixed inset-0 z-[var(--z-curtain)] flex flex-col bg-page transition-[opacity,transform] duration-[250ms] ease-[var(--ease-standard)] ${
        isExiting
          ? "pointer-events-none -translate-y-3 opacity-0"
          : "pointer-events-auto translate-y-0 opacity-100"
      }`}
    >
      <DepartmentLoader
        title={context.title}
        subtitle={context.subtitle}
        logo={context.logo}
        logoAlt={context.logoAlt}
        logoFit={context.logoFit}
        monogram={context.monogram}
      />
    </div>
  );
}
