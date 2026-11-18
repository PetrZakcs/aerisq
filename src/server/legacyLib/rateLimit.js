// Simple per-IP rate limiting for the public, unauthenticated form endpoints (submit-application,
// submit-audit, portal-request-link) — these had zero abuse protection beyond a honeypot field
// (see the "co dál bys udělal(a) pro bezpečnost" review, 12 Sep 2026). Backed by a small Postgres
// table rather than an in-memory counter, since Vercel serverless functions are stateless between
// invocations — an in-process counter would reset on every cold start and never actually limit
// anything under real traffic.
//
// The IP is hashed (never stored in plain text) since it's the closest thing to personal data this
// table holds and the only thing actually needed is "is this the same caller", not the caller's
// real address.
const crypto = require('crypto');
const { insertRow, selectRows } = require('./supabaseAdmin');

const DEFAULT_MAX_HITS = 5;
const DEFAULT_WINDOW_MINUTES = 10;

function getClientIp(req) {
  // Vercel sets x-forwarded-for; take the first (client-side) hop. Falls back to the raw socket
  // address for local/dev use, and to a constant if neither is available (fails open below rather
  // than crash the caller's request over a missing header).
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function hashIp(ip) {
  return crypto.createHash('sha256').update(ip).digest('hex');
}

const memoryHitMap = new Map();
let lastCleanup = Date.now();

function checkMemoryLimit(key, maxHits, windowMs) {
  const now = Date.now();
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
  if (timestamps.length >= maxHits) {
    return false;
  }
  timestamps.push(now);
  memoryHitMap.set(key, timestamps);
  return true;
}

// Core check, keyed by an arbitrary already-hashed string -- lets callers rate-limit by something
// other than caller IP (see checkRateLimitByEmail below, used to stop someone email-bombing one
// specific address from many different IPs, which plain IP-based limiting can't catch).
// Returns true if the request is allowed to proceed, false if it should be rejected.
// Fails OPEN on any error talking to Supabase — a broken rate limiter must never itself take down
// a public form that was working fine before this existed.
async function checkRateLimitByKey(keyHash, action, { maxHits = DEFAULT_MAX_HITS, windowMinutes = DEFAULT_WINDOW_MINUTES } = {}) {
  const windowMs = windowMinutes * 60000;
  const cacheKey = `${action}:${keyHash}`;

  // Layer 1: In-memory fast drop
  if (!checkMemoryLimit(cacheKey, maxHits, windowMs)) {
    return false;
  }

  try {
    const sinceIso = new Date(Date.now() - windowMs).toISOString();
    const recent = await selectRows(
      'rate_limit_hits',
      `select=id&key_hash=eq.${keyHash}&action=eq.${encodeURIComponent(action)}&created_at=gte.${encodeURIComponent(sinceIso)}`
    );
    if (recent.length >= maxHits) return false;
    await insertRow('rate_limit_hits', { key_hash: keyHash, action });
    return true;
  } catch (e) {
    console.error('[rateLimit] check failed, failing open', e);
    return true;
  }
}

function checkRateLimit(req, action, opts) {
  return checkRateLimitByKey(hashIp(getClientIp(req)), action, opts);
}

function checkRateLimitByEmail(email, action, opts) {
  return checkRateLimitByKey(crypto.createHash('sha256').update(String(email).trim().toLowerCase()).digest('hex'), action, opts);
}

module.exports = { checkRateLimit, checkRateLimitByEmail };
