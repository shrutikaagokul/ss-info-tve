interface RateLimitRecord {
  timestamps: number[];
}

const caches: Record<string, Map<string, RateLimitRecord>> = {
  inquiry: new Map<string, RateLimitRecord>(),
  careers: new Map<string, RateLimitRecord>()
};

// Periodic cleanup to prevent memory leaks in long-running processes
if (typeof globalThis !== "undefined") {
  const intervalKey = "__rateLimitCleanupInterval";
  if (!(globalThis as any)[intervalKey]) {
    (globalThis as any)[intervalKey] = setInterval(() => {
      const now = Date.now();
      const tenMinutes = 10 * 60 * 1000;
      
      for (const cacheName of Object.keys(caches)) {
        const cache = caches[cacheName];
        for (const [ip, record] of cache.entries()) {
          const active = record.timestamps.filter(t => now - t < tenMinutes);
          if (active.length === 0) {
            cache.delete(ip);
          } else {
            record.timestamps = active;
          }
        }
      }
    }, 60000); // clean up every 60 seconds
  }
}

/**
 * Extracts the user's IP address from common request headers.
 */
export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

/**
 * Validates that an IP address has not made more than 3 requests in the last 10 minutes.
 */
export function checkRateLimit(
  ip: string, 
  formType: "inquiry" | "careers"
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const tenMinutes = 10 * 60 * 1000;
  const cache = caches[formType];
  
  if (!cache) {
    return { success: true, remaining: 999, resetTime: now };
  }
  
  let record = cache.get(ip);
  if (!record) {
    record = { timestamps: [] };
    cache.set(ip, record);
  }
  
  // Filter timestamps within last 10 minutes
  record.timestamps = record.timestamps.filter(t => now - t < tenMinutes);
  
  if (record.timestamps.length >= 3) {
    const oldestTimestamp = record.timestamps[0];
    const resetTime = oldestTimestamp + tenMinutes;
    return {
      success: false,
      remaining: 0,
      resetTime
    };
  }
  
  record.timestamps.push(now);
  return {
    success: true,
    remaining: 3 - record.timestamps.length,
    resetTime: now + tenMinutes
  };
}
