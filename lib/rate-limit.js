// In-memory sliding-window rate limiter. Counts are kept per server instance,
// so on serverless hosting this slows abuse down rather than enforcing an
// exact global limit.
const buckets = new Map();
const MAX_BUCKETS = 5000;

function recentHits(key, windowMs, now) {
  return (buckets.get(key)?.hits ?? []).filter((time) => now - time < windowMs);
}

function removeExpired(now) {
  for (const [key, { hits, windowMs }] of buckets) {
    if (now - hits[hits.length - 1] >= windowMs) buckets.delete(key);
  }
}

// The site sits behind Cloudflare, which sets cf-connecting-ip to the visitor.
function getClientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",").pop().trim() ||
    "unknown"
  );
}

/**
 * Returns 0 if the request is allowed, otherwise the seconds to wait.
 * `total` caps all visitors together, in case someone rotates IP addresses.
 */
export function checkRateLimit(request, { name, perIp, total, windowMs }) {
  const now = Date.now();
  if (buckets.size > MAX_BUCKETS) removeExpired(now);

  const limits = [
    [`${name}:ip:${getClientIp(request)}`, perIp],
    [`${name}:total`, total],
  ].map(([key, max]) => ({ key, max, hits: recentHits(key, windowMs, now) }));

  const blocked = limits.find(({ hits, max }) => hits.length >= max);
  if (blocked) {
    return Math.max(1, Math.ceil((blocked.hits[0] + windowMs - now) / 1000));
  }

  for (const { key, hits } of limits) {
    buckets.set(key, { hits: [...hits, now], windowMs });
  }
  return 0;
}
