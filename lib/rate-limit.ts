const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 1000;

const requestLogByIp = new Map<string, number[]>();

function pruneExpiredTimestamps(timestamps: number[], cutoff: number): number[] {
  return timestamps.filter((stamp) => stamp > cutoff);
}

/** In-memory sliding-window IP limiter with zero writable disk dependency. */
export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  if (requestLogByIp.size >= MAX_TRACKED_IPS) {
    for (const [key, stamps] of requestLogByIp.entries()) {
      const active = pruneExpiredTimestamps(stamps, cutoff);
      if (active.length === 0) {
        requestLogByIp.delete(key);
      } else {
        requestLogByIp.set(key, active);
      }
    }
  }

  const recent = pruneExpiredTimestamps(
    requestLogByIp.get(clientKey) ?? [],
    cutoff
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLogByIp.set(clientKey, recent);
    return false;
  }

  recent.push(now);
  requestLogByIp.set(clientKey, recent);
  return true;
}
