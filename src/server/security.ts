import { NextResponse } from 'next/server';

const MAX_PAYLOAD_BYTES = 65536; // 64 KB

const ALLOWED_ORIGIN_PATTERNS = [
  /^https?:\/\/localhost(?::\d+)?$/,
  /^https?:\/\/127\.0\.0\.1(?::\d+)?$/,
  /^https:\/\/aerisq\.cz$/,
  /^https:\/\/www\.aerisq\.cz$/,
  /^https:\/\/portal\.aerisq\.cz$/,
  /^https:\/\/.*\.vercel\.app$/,
];

export function validateRequestSecurity(request: Request): NextResponse | null {
  // 1. Payload size guard against memory exhaustion / payload inflation DoS
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'payload_too_large', message: 'Velikost požadavku překročila povolený limit (64 KB).' },
      { status: 413 }
    );
  }

  // 2. Cross-Origin Request Forgery (CSRF) protection
  const origin = request.headers.get('origin');
  if (origin && origin !== 'null') {
    const isAllowed = ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
    if (!isAllowed) {
      console.warn(`[security] Blocked cross-origin request from: ${origin}`);
      return NextResponse.json(
        { error: 'forbidden_origin', message: 'Požadavek z neautorizované domény byl zablokován.' },
        { status: 403 }
      );
    }
  }

  return null;
}
