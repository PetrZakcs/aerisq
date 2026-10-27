// Vercel Routing Middleware — exists ONLY for the portal subdomain's root path
// (portal.aerisq.cz, or the legacy portal.aerisq.tech during the domain migration).
//
// /clients and /portal used to be handled here too, via rewrite() — removed. A plain vercel.json
// `rewrites` entry (the same mechanism that already correctly serves /admin -> /admin.html) is all
// either of those paths ever needed, since neither collides with an existing static file the way
// "/" does (see below). Having them in this function's matcher meant Routing Middleware claimed
// those requests before the plain rewrites entries ever got a chance to run — and rewrite() itself
// wasn't resolving them correctly in production (still 404, confirmed live via Vercel's request
// log), for reasons not fully understood and no longer worth chasing now that the simpler path
// works. Keep this file's surface area as small as the one case that genuinely needs it.
//
// That one case: a request to "portal.aerisq.cz/" always matches the literal index.html file
// first — Vercel checks for a real static file/API route match before applying `rewrites`,
// regardless of any `has` host condition on a rewrite rule (same class of precedence issue
// documented in SETUP.md's 21. 8. 2026 routing fix). Routing Middleware runs earlier than that
// static resolution, so it's the only mechanism that can override it here.
const { rewrite, next } = require('@vercel/functions');

module.exports = function proxy(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || '';
  if ((host === 'portal.aerisq.cz' || host === 'portal.aerisq.tech') && url.pathname === '/') {
    return rewrite(new URL('/portal.html', request.url));
  }
  return next();
};

module.exports.config = {
  matcher: ['/'],
  runtime: 'nodejs'
};
