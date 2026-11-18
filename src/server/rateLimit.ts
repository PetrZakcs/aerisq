import crypto from 'crypto';
import { insertRow, selectRows } from './supabase';

const DEFAULT_MAX_HITS = 10;
const DEFAULT_WINDOW_MINUTES = 10;

// In-memory sliding window cache to prevent Database Denial of Service (DB-DoS).
// If a bot hammers the endpoint with high frequency, it gets dropped in-memory
// in < 0.1ms without touching Supabase Postgres connections.
const memoryHitMap = new Map<string, number[]>();
let lastCleanup = Date.now();

function checkMemoryLimit(key: string, maxHits: number, windowMs: number): boolean {
  const now = Date.now();

  // Periodic prune every 5 minutes to prevent memory leaks
  if (now - lastCleanup > 300000) {
    lastCleanup = now;
    for (const [k, timestamps] of memoryHitMap.entries()) {
      const active = timestamps.filter((t) => now - t < windowMs);
      if (active.length === 0) {
        memoryHitMap.delete(k);
      } else {
        memoryHitMap.set(k, active);
      }
    }
  }

  const timestamps = (memoryHitMap.get(key) || []).filter((t) => now - t < windowMs);

  // Fast in-memory rejection if hitting more than allowed
  if (timestamps.length >= maxHits) {
    return false;
  }

  timestamps.push(now);
  memoryHitMap.set(key, timestamps);
  return true;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return '127.0.0.1';
}

export function hashValue(val: string): string {
  return crypto.createHash('sha256').update(val).digest('hex');
}

export async function checkRateLimit(
  request: Request,
  action: string,
  options: { maxHits?: number; windowMinutes?: number } = {}
): Promise<boolean> {
  const maxHits = options.maxHits ?? DEFAULT_MAX_HITS;
  const windowMinutes = options.windowMinutes ?? DEFAULT_WINDOW_MINUTES;
  const windowMs = windowMinutes * 60000;

  const ip = getClientIp(request);
  const keyHash = hashValue(ip);
  const cacheKey = `${action}:${keyHash}`;

  // Layer 1: In-memory fast-rejection guard (0ms overhead, protects DB)
  if (!checkMemoryLimit(cacheKey, maxHits, windowMs)) {
    return false;
  }

  // Layer 2: Distributed Postgres persistence (cross-instance accuracy on Vercel)
  try {
    const sinceIso = new Date(Date.now() - windowMs).toISOString();

    const recent = await selectRows(
      'rate_limit_hits',
      `select=id&key_hash=eq.${keyHash}&action=eq.${encodeURIComponent(action)}&created_at=gte.${encodeURIComponent(sinceIso)}`
    );

    if (recent.length >= maxHits) {
      return false;
    }

    await insertRow('rate_limit_hits', { key_hash: keyHash, action });
    return true;
  } catch (err) {
    // Fail OPEN: Database error must never block honest users
    console.error('[rateLimit] DB check failed, failing open:', err);
    return true;
  }
}
