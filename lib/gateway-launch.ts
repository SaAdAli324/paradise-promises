import type { DepartmentId } from "@/types/department";

export interface GatewayLaunchPayload {
  departmentId: DepartmentId;
  href: string;
  rect: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
}

export const GATEWAY_LAUNCH_EVENT = "pp-gateway-launch";

let lastCardLaunchAt = 0;

/** Dispatches an app-style expanding card launch and suppresses duplicate route curtains. */
export function triggerGatewayLaunch(payload: GatewayLaunchPayload): void {
  lastCardLaunchAt = Date.now();
  window.dispatchEvent(
    new CustomEvent<GatewayLaunchPayload>(GATEWAY_LAUNCH_EVENT, {
      detail: payload,
    })
  );
}

/** Returns true once if a gateway card launch was triggered within the last 2 seconds. */
export function consumeCardLaunchSuppression(): boolean {
  if (lastCardLaunchAt > 0 && Date.now() - lastCardLaunchAt < 2000) {
    lastCardLaunchAt = 0;
    return true;
  }
  return false;
}
