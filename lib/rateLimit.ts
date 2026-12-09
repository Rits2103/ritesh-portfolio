import "server-only";
/**
 * Basic in-memory sliding-window rate limiter, keyed by client IP.
 *
 * Limitation: on Vercel each serverless instance has its own memory, so limits
 * are per instance and reset on cold starts. That's enough to stop casual abuse
 * of a portfolio. For strict global limits, swap this for Upstash Redis
 * (@upstash/ratelimit); see the README.
 */

type Window = { limit: number; ms: number };

export function createRateLimiter(windows: Window[]) {
  const hits = new Map<string, number[]>();
  const longest = Math.max(...windows.map((w) => w.ms));

  return function check(key: string): { ok: true } | { ok: false; retryAfter: number } {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < longest);

    for (const w of windows) {
      const inWindow = recent.filter((t) => now - t < w.ms);
      if (inWindow.length >= w.limit) {
        return { ok: false, retryAfter: Math.ceil((inWindow[0] + w.ms - now) / 1000) };
      }
    }

    recent.push(now);
    hits.set(key, recent);

    // Keep memory bounded on long-lived instances.
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.every((t) => now - t >= longest)) hits.delete(k);
    }
    return { ok: true };
  };
}

/** Best-effort client IP from the proxy headers Vercel sets. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
