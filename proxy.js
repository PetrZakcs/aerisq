// Vercel Routing Middleware — routes /clients and portal.aerisq.tech requests to portal.html.
//
// runtime: 'nodejs' below is load-bearing, not decoration. Routing Middleware defaults to the
// Edge runtime when left unset, and Edge does not support CommonJS require() the way this file
// (and every other server file in this project) is written — every path this function's matcher
// covers (/, /clients, /portal) was 404ing in production while /admin (handled by a plain
// vercel.json rewrite that never touches this file) worked fine. Confirmed live: this was
// invisible to `vercel dev`, which runs functions under Node regardless of the declared runtime.
const { rewrite, next } = require('@vercel/functions');

module.exports = function proxy(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || '';
  if (url.pathname === '/clients' || url.pathname.startsWith('/clients/') || url.pathname === '/portal' || url.pathname.startsWith('/portal/')) {
    return rewrite(new URL('/portal.html', request.url));
  }
  if (host === 'portal.aerisq.tech' && url.pathname === '/') {
    return rewrite(new URL('/portal.html', request.url));
  }
  return next();
};

module.exports.config = {
  matcher: ['/', '/clients', '/clients/:path*', '/portal', '/portal/:path*'],
  runtime: 'nodejs'
};
