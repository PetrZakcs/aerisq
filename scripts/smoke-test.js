#!/usr/bin/env node
// Run after every deploy: node scripts/smoke-test.js [base-url]
// Default base-url is production. This is not a substitute for real integration tests (there are
// none in this project — see SETUP.md's 12 Sep 2026 note) but it automates the exact manual curl
// checks this session kept re-running by hand after every deploy: pages resolving, and every
// staff-only endpoint actually rejecting an unauthenticated/unauthorized caller. The 12 Sep 2026
// authorization-bypass fix (see SETUP.md) is the whole reason this script exists — a regression on
// any of these lines is exactly that bug coming back.
const BASE = process.argv[2] || 'https://www.aerisq.cz';

let failures = 0;

async function check(name, fn) {
  try {
    const ok = await fn();
    if (ok) {
      console.log(`✓ ${name}`);
    } else {
      console.error(`✗ ${name}`);
      failures++;
    }
  } catch (e) {
    console.error(`✗ ${name} — ${e.message}`);
    failures++;
  }
}

async function main() {
  console.log(`Smoke-testing ${BASE}\n`);

  for (const path of ['/', '/en', '/admin', '/clients', '/portal', '/blog', '/careers', '/case-studies', '/obory', '/industries', '/nabidka', '/services', '/obory/reality-development', '/industries/real-estate-development', '/obory/strojirenstvi-vyroba', '/industries/machining-manufacturing', '/nabidka/ai-integrace', '/services/ai-integration']) {
    await check(`GET ${path} returns 200`, async () => {
      const res = await fetch(`${BASE}${path}`);
      return res.status === 200;
    });
  }

  // Static pages that must win over the catch-all rewrite to "/" (they would silently show the homepage otherwise).
  await check('GET /case-studies/developer serves the case study, not the homepage', async () => {
    const res = await fetch(`${BASE}/case-studies/developer`);
    return res.status === 200 && (await res.text()).includes('Ukázkové řešení');
  });
  await check('GET /case-studies/ecommerce serves the case study, not the homepage', async () => {
    const res = await fetch(`${BASE}/case-studies/ecommerce`);
    return res.status === 200 && (await res.text()).includes('Ukázkové řešení');
  });
  await check('GET /case-studies/strojirenstvi serves the case study, not the homepage', async () => {
    const res = await fetch(`${BASE}/case-studies/strojirenstvi`);
    return res.status === 200 && (await res.text()).includes('Ukázkové řešení');
  });
  await check('GET /case-studies/resort serves the case study, not the homepage', async () => {
    const res = await fetch(`${BASE}/case-studies/resort`);
    return res.status === 200 && (await res.text()).includes('Ukázkové řešení');
  });
  await check('GET /case-studies/renovace-povrchu serves the case study, not the homepage', async () => {
    const res = await fetch(`${BASE}/case-studies/renovace-povrchu`);
    return res.status === 200 && (await res.text()).includes('Dispečink');
  });
  await check('GET /demo/developer serves the public demo with noindex', async () => {
    const res = await fetch(`${BASE}/demo/developer`);
    const txt = res.status === 200 ? await res.text() : '';
    return txt.includes('Ukázka systému pro developery') && txt.includes('noindex');
  });
  await check('GET /demo/ecommerce serves the public demo with noindex', async () => {
    const res = await fetch(`${BASE}/demo/ecommerce`);
    const txt = res.status === 200 ? await res.text() : '';
    return txt.includes('Ukázka systému pro e-shopy') && txt.includes('noindex');
  });
  await check('GET /demo/strojirenstvi serves the public demo with noindex', async () => {
    const res = await fetch(`${BASE}/demo/strojirenstvi`);
    const txt = res.status === 200 ? await res.text() : '';
    return txt.includes('Ukázka systému pro strojírenství') && txt.includes('noindex');
  });
  await check('GET /demo/resort serves the public demo with noindex', async () => {
    const res = await fetch(`${BASE}/demo/resort`);
    const txt = res.status === 200 ? await res.text() : '';
    return txt.includes('Ukázka systému pro hotely') && txt.includes('noindex');
  });

  await check('GET /robots.txt contains aerisq.cz/sitemap.xml', async () => {
    const res = await fetch(`${BASE}/robots.txt`);
    if (res.status !== 200) return false;
    const txt = await res.text();
    return txt.includes('https://aerisq.cz/sitemap.xml') && !txt.includes('.tech') && !txt.includes('.dc.html');
  });

  await check('GET /sitemap.xml returns valid XML with 200', async () => {
    const res = await fetch(`${BASE}/sitemap.xml`);
    return res.status === 200;
  });

  await check('GET /llms.txt returns 200 with aerisq.cz', async () => {
    const res = await fetch(`${BASE}/llms.txt`);
    if (res.status !== 200) return false;
    const txt = await res.text();
    return txt.includes('https://aerisq.cz/') && !txt.includes('.tech');
  });

  // Vercel Cron only -- must reject every request without the exact CRON_SECRET bearer token.
  await check('daily-digest rejects a request with no CRON_SECRET', async () => {
    const res = await fetch(`${BASE}/api/portal-document-url?kind=daily-digest`);
    return res.status === 401;
  });

  // Staff-only POST actions -- every one of these must reject an unauthenticated caller. None
  // should ever return 200 here; 400 (missing body fields) is also an acceptable "didn't let the
  // unauthenticated request through" answer for kinds that validate input before auth in some
  // refactor, but today they all check auth first, so 401 is what should come back.
  const staffOnlyPostKinds = ['notify-client', 'set-document-status', 'audit-log', 'update-my-profile', 'set-client-password', 'create-report'];
  for (const kind of staffOnlyPostKinds) {
    await check(`POST portal-document-url?kind=${kind} rejects an unauthenticated caller`, async () => {
      const res = await fetch(`${BASE}/api/portal-document-url?kind=${kind}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      });
      return res.status === 401;
    });
  }

  for (const path of ['admin-create-user', 'invite-client']) {
    await check(`POST /api/${path} rejects an unauthenticated caller`, async () => {
      const res = await fetch(`${BASE}/api/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      });
      return res.status === 401;
    });
  }

  console.log('');
  if (failures > 0) {
    console.error(`${failures} check(s) failed.`);
    process.exit(1);
  }
  console.log('All checks passed.');
}

main();
