import type { RateLimiter } from "./chat.js";

// These counters are shared within one Node process.
export function createRateLimiter(limit: number): RateLimiter {
  const counts = new Map<string, { count: number; expires: number }>();

  return {
    async limit({ key }) {
      const now = Date.now();
      for (const [client, record] of counts) {
        if (record.expires <= now) counts.delete(client);
      }
      const record = counts.get(key) ?? { count: 0, expires: now + 60_000 };
      if (record.count >= limit) return { success: false };
      record.count++;
      counts.set(key, record);
      return { success: true };
    },
  };
}
