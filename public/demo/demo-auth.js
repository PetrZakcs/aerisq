/**
 * AerisQ Demo Super Admin Gate, Presenter Engine & VIP Client Access
 * 
 * Provides:
 * 1. Presenter mode for AerisQ staff, enabled only by logging into /admin as a super admin.
 * 2. VIP Client Access: Cryptographically signed links generated from /admin allow specific clients
 *    to access 100% unlocked demos without requiring email input, passwords, or signup.
 * 3. Visual locking of sensitive ERP/pricing calculations for unauthenticated public visitors.
 * 4. Direct scheduling via Calendly or relevant case study form (never redirects to generic homepage).
 */

(function() {
  const STORAGE_KEY_AUTH = 'aerisq_superadmin_auth';
  const STORAGE_KEY_SESSION = 'aerisq_admin_session';
  const STORAGE_KEY_VIEW_MODE = 'aerisq_demo_view_mode'; // 'superadmin' | 'public'
  const STORAGE_KEY_VIP = 'aerisq_vip_demo_session';
  const VIP_SALT = 'aerisq_vip_secret_2026';

  // Fast synchronous Pure JS SHA-256 for deterministic VIP token hashing across all devices & in-app webviews
  function sha256Sync(ascii) {
    function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = 'length', i, j, result = '', words = [], asciiBitLength, hash = [], k = [], primeCounter = 0, isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = true;
        hash[primeCounter] = (mathPow(candidate, .5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1/3) * maxWord) | 0;
      }
    }
    ascii = unescape(encodeURIComponent(ascii));
    asciiBitLength = ascii[lengthProperty] * 8;
    ascii += '\x80';
    while (ascii[lengthProperty] % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
    words[words[lengthProperty]] = (asciiBitLength);
    for (j = 0; j < words[lengthProperty];) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var i2 = i + j, w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
        var temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j >= 0; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? 0 : '') + b.toString(16);
      }
    }
    return result;
  }

  function getCurrentSector() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const querySec = (urlParams.get('sector') || urlParams.get('sec') || '').toLowerCase().trim();
      if (querySec) return querySec;
    } catch(e) {}
    const p = (window.location.pathname || '').toLowerCase();
    if (p.includes('resort-30p')) return 'resort-30p';
    if (p.includes('cisteni-povrchu') || p.includes('renovace-povrchu') || p.includes('surface')) return 'cisteni-povrchu';
    if (p.includes('strojirenstvi')) return 'strojirenstvi';
    if (p.includes('ecommerce')) return 'ecommerce';
    if (p.includes('developer')) return 'developer';
    if (p.includes('resort')) return 'resort';
    return 'general';
  }

  function getRelevantCaseStudyUrl() {
    const sec = getCurrentSector();
    if (sec === 'cisteni-povrchu') return '/case-studies/renovace-povrchu#audit';
    if (sec === 'strojirenstvi') return '/case-studies/strojirenstvi#audit';
    if (sec === 'resort' || sec === 'resort-30p') return '/case-studies/resort#audit';
    if (sec === 'ecommerce') return '/case-studies/ecommerce#hovor';
    if (sec === 'developer') return '/case-studies/developer#hovor';
    return '/case-studies';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function computeVipTokenSync(sector, client, expTs) {
    const raw = `${String(sector).toLowerCase().trim()}|${String(client).toLowerCase().trim()}|${expTs}|${VIP_SALT}`;
    return sha256Sync(raw).slice(0, 24);
  }

  async function computeVipToken(sector, client, expTs) {
    return computeVipTokenSync(sector, client, expTs);
  }

  function getStoredAuth() {
    try {
      const sa = JSON.parse(localStorage.getItem(STORAGE_KEY_AUTH) || 'null');
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY_SESSION) || 'null');
      if (sa && sa.role === 'super_admin' && s && s.access_token) {
        return { isSuperAdmin: true, email: sa.email, name: sa.name || 'AerisQ' };
      }
    } catch (e) {}
    return null;
  }

  let vipClient = null;
  let vipExpired = false;

  function verifyUrlVipAccessSync() {
    try {
      const params = new URLSearchParams(window.location.search);
      const vip = params.get('vip');
      const client = params.get('client') || params.get('c');
      const exp = parseInt(params.get('exp') || '0', 10);
      const token = params.get('token') || params.get('t');

      if (vip === '1' && client && token) {
        const sec = getCurrentSector();
        const expectedToken = computeVipTokenSync(sec, client, exp);
        if (expectedToken === token) {
          if (exp > 0 && Date.now() > exp) {
            vipExpired = true;
            vipClient = { client, expired: true, expDate: new Date(exp) };
            try { sessionStorage.removeItem(STORAGE_KEY_VIP); } catch(e) {}
          } else {
            vipExpired = false;
            vipClient = { client, exp, token, sector: sec };
            try {
              sessionStorage.setItem(STORAGE_KEY_VIP, JSON.stringify(vipClient));
            } catch(e) {}
            // Log access asynchronously
            try {
              fetch('/api/demo-stat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sector: sec, abTestName: 'vip_demo_open', abVariant: client.slice(0, 40) })
              }).catch(() => {});
            } catch(e) {}
          }
          return true;
        }
      }
    } catch(e) {}
    return false;
  }

  // 1. Check URL parameters immediately (synchronous on page load)
  verifyUrlVipAccessSync();

  // 2. If not in URL, restore from sessionStorage (subsequent navigation within demo)
  if (!vipClient) {
    try {
      const cachedVip = JSON.parse(sessionStorage.getItem(STORAGE_KEY_VIP) || 'null');
      const sec = getCurrentSector();
      if (cachedVip && (cachedVip.sector === sec || cachedVip.sector === 'general')) {
        if (cachedVip.exp > 0 && Date.now() > cachedVip.exp) {
          vipExpired = true;
          vipClient = { client, expired: true, expDate: new Date(cachedVip.exp) };
          sessionStorage.removeItem(STORAGE_KEY_VIP);
        } else {
          vipClient = cachedVip;
        }
      }
    } catch (e) {}
  }

  const auth = getStoredAuth();
  let viewMode = localStorage.getItem(STORAGE_KEY_VIEW_MODE) || (auth ? 'superadmin' : 'public');

  window.AerisQDemoAuth = {
    auth,
    isSuperAdmin: () => !!auth,
    isVip: () => !!vipClient && !vipExpired,
    isUnlocked: () => (!!auth && viewMode === 'superadmin') || (!!vipClient && !vipExpired),
    getViewMode: () => viewMode,
    getVipClient: () => vipClient,

    setViewMode: function(mode) {
      viewMode = mode;
      localStorage.setItem(STORAGE_KEY_VIEW_MODE, mode);
      applyState();
    },

    toggleViewMode: function() {
      this.setViewMode(viewMode === 'superadmin' ? 'public' : 'superadmin');
    },

    showLockModal: function(featureName, details) {
      openModal(featureName, details);
    }
  };

  // Inject Styles
  const style = document.createElement('style');
  style.id = 'aerisq-superadmin-styles';
  style.textContent = `
    /* Presenter Top Bar */
    .sa-presenter-bar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: linear-gradient(90deg, #09090b 0%, #111113 100%);
      border-bottom: 1px solid rgba(52, 211, 153, 0.4);
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11.5px;
      color: #fafafa;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }
    .sa-presenter-bar .sa-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #34d399;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .sa-presenter-bar .sa-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #34d399;
      box-shadow: 0 0 8px #34d399;
      animation: saPulse 2s infinite;
    }
    @keyframes saPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.85); }
    }
    .sa-presenter-bar .sa-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sa-toggle-btn {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fafafa;
      padding: 4px 10px;
      border-radius: 4px;
      font-size: 11px;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.15s;
    }
    .sa-toggle-btn:hover {
      background: rgba(52, 211, 153, 0.15);
      border-color: #34d399;
      color: #34d399;
    }
    .sa-toggle-btn.active {
      background: #34d399;
      color: #04140d;
      font-weight: 700;
      border-color: #34d399;
    }

    /* VIP Client Top Bar */
    .aq-vip-bar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: linear-gradient(90deg, #051a11 0%, #0d0f12 100%);
      border-bottom: 1px solid rgba(52, 211, 153, 0.45);
      padding: 8px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11.5px;
      color: #fafafa;
      box-shadow: 0 4px 24px rgba(0,0,0,0.6);
      flex-wrap: wrap;
      animation: aqFadeIn 0.25s ease;
    }
    .aq-vip-left {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .aq-vip-star {
      color: #fbbf24;
      font-size: 14px;
    }
    .aq-vip-title {
      color: #e4e4e7;
      letter-spacing: 0.02em;
    }
    .aq-vip-title strong {
      color: #34d399;
      font-weight: 700;
    }
    .aq-vip-pill {
      font-size: 10px;
      padding: 2px 7px;
      background: rgba(52, 211, 153, 0.15);
      border: 1px solid rgba(52, 211, 153, 0.3);
      color: #34d399;
      border-radius: 4px;
      font-weight: 700;
      letter-spacing: 0.04em;
    }
    .aq-vip-right {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-left: auto;
    }
    .aq-vip-exp {
      font-size: 11px;
      color: #a1a1aa;
    }
    .aq-vip-cta {
      background: #34d399;
      color: #04140d !important;
      font-weight: 700;
      font-size: 11.5px;
      padding: 5px 12px;
      border-radius: 4px;
      text-decoration: none;
      transition: all 0.15s;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .aq-vip-cta:hover {
      filter: brightness(1.1);
      transform: translateY(-1px);
    }

    /* VIP Expired Bar */
    .aq-vip-expired-bar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: #1c1111;
      border-bottom: 1px solid rgba(239, 68, 68, 0.4);
      padding: 8px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11.5px;
      color: #fca5a5;
      flex-wrap: wrap;
    }
    .aq-vip-expired-cta {
      background: #ef4444;
      color: #fff !important;
      font-weight: 700;
      font-size: 11.5px;
      padding: 5px 12px;
      border-radius: 4px;
      text-decoration: none;
    }

    /* Locked Section Overlay */
    .aq-locked-container {
      position: relative;
    }
    .aq-locked-container.is-locked .aq-blur-target {
      filter: blur(6px) grayscale(0.4);
      pointer-events: none !important;
      user-select: none !important;
      opacity: 0.55;
      transition: filter 0.25s, opacity 0.25s;
    }
    .aq-locked-overlay {
      display: none;
      position: absolute;
      inset: 0;
      z-index: 25;
      background: rgba(11, 11, 13, 0.75);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: inherit;
      padding: 24px;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 12px;
      animation: aqFadeIn 0.2s ease;
    }
    .aq-locked-container.is-locked .aq-locked-overlay {
      display: flex;
    }
    .aq-locked-icon {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.15);
      display: grid;
      place-items: center;
      font-size: 16px;
      color: #e4e4e7;
    }
    .aq-locked-title {
      font-weight: 700;
      font-size: 14px;
      letter-spacing: -0.01em;
      color: #fafafa;
      max-width: 380px;
    }
    .aq-locked-desc {
      font-size: 12px;
      color: #a1a1aa;
      line-height: 1.45;
      max-width: 360px;
      margin: 0;
    }
    .aq-locked-cta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #34d399;
      color: #04140d !important;
      font-weight: 700;
      font-size: 12px;
      padding: 8px 16px;
      border-radius: 999px;
      text-decoration: none;
      margin-top: 4px;
      box-shadow: 0 4px 15px rgba(52, 211, 153, 0.3);
      cursor: pointer;
      border: none;
      font-family: inherit;
      transition: transform 0.15s;
    }
    .aq-locked-cta:hover {
      transform: scale(1.02);
      filter: brightness(1.08);
    }
    .aq-admin-unlock-hint {
      font-size: 10px;
      color: #71717a;
      cursor: pointer;
      text-decoration: underline;
      margin-top: 4px;
    }

    @media (max-width: 860px) {
      .aq-locked-container.is-locked {
        max-height: 280px;
        overflow: hidden;
        position: relative;
        padding: 14px !important;
      }
      .aq-locked-container.is-locked .aq-blur-target {
        max-height: 210px;
        overflow: hidden;
        pointer-events: none !important;
        user-select: none !important;
      }
      .aq-locked-overlay {
        padding: 16px 14px;
        gap: 8px;
      }
      .aq-locked-icon {
        width: 32px;
        height: 32px;
        font-size: 14px;
      }
      .aq-locked-title {
        font-size: 13px;
        line-height: 1.25;
        max-width: 290px;
      }
      .aq-locked-desc {
        font-size: 11px;
        line-height: 1.35;
        max-width: 280px;
      }
      .aq-locked-cta {
        font-size: 11.5px;
        padding: 7px 15px;
        margin-top: 2px;
      }
      .aq-admin-unlock-hint {
        font-size: 9.5px;
        margin-top: 2px;
      }
      .aq-modal-backdrop {
        padding: 12px;
      }
      .aq-modal-card {
        padding: 18px 16px;
        gap: 12px;
        border-radius: 10px;
      }
    }

    /* Fast modal backdrop */
    .aq-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: rgba(0,0,0,0.8);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .aq-modal-card {
      background: #0d0d0f;
      border: 1px solid rgba(52,211,153,0.35);
      border-radius: 12px;
      max-width: 480px;
      width: 100%;
      padding: 26px;
      color: #fafafa;
      box-shadow: 0 25px 60px rgba(0,0,0,0.85);
      display: flex;
      flex-direction: column;
      gap: 16px;
      animation: aqFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes aqFadeIn {
      from { opacity: 0; transform: scale(0.97); }
      to { opacity: 1; transform: scale(1); }
    }

    /* Anti-Espionage Full Shield */
    body.aq-shield-active > *:not(.aq-espionage-shield):not(#sa-presenter-bar):not(#aq-vip-bar):not(#aq-vip-expired-bar):not(script):not(style) {
      filter: blur(16px) grayscale(40%) !important;
      pointer-events: none !important;
      user-select: none !important;
      -webkit-user-select: none !important;
    }
    .aq-espionage-shield {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: radial-gradient(ellipse 70% 60% at 50% 35%, rgba(12, 17, 14, 0.94) 0%, rgba(4, 5, 5, 0.98) 100%);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .aq-espionage-card {
      max-width: 520px;
      width: 100%;
      background: #0c0e0d;
      border: 1px solid rgba(52, 211, 153, 0.4);
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.95), 0 0 50px rgba(52, 211, 153, 0.12);
      border-radius: 16px;
      padding: 34px 28px;
      text-align: center;
      color: #fafafa;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      animation: aqFadeIn 0.25s ease;
      box-sizing: border-box;
    }
    .aq-espionage-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px;
      border-radius: 9999px;
      background: rgba(52, 211, 153, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      color: #34d399;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .aq-espionage-title {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.025em;
      margin: 4px 0 0;
      color: #ffffff;
      line-height: 1.25;
    }
    .aq-espionage-desc {
      font-size: 13.5px;
      color: #a1a1aa;
      line-height: 1.55;
      margin: 0;
      max-width: 440px;
    }
    .aq-espionage-btn-primary {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 13px 22px;
      border-radius: 10px;
      background: #34d399;
      color: #04140d;
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      box-shadow: 0 0 24px rgba(52, 211, 153, 0.4);
      transition: all 0.15s ease;
      box-sizing: border-box;
    }
    .aq-espionage-btn-primary:hover {
      transform: scale(1.015);
      background: #4ade80;
    }
    .aq-espionage-btn-secondary {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      padding: 10px 18px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #d4d4d8;
      font-size: 12.5px;
      text-decoration: none;
      transition: all 0.15s ease;
      box-sizing: border-box;
    }
    .aq-espionage-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
    }
    .aq-espionage-footer {
      margin-top: 6px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      width: 100%;
      font-size: 11.5px;
      color: #71717a;
      line-height: 1.45;
    }
    .aq-espionage-footer a {
      color: #34d399;
      text-decoration: none;
    }
    .aq-espionage-footer a:hover {
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);

  // Async token verification from URL parameters
  async function verifyUrlVipAccess() {
    const params = new URLSearchParams(window.location.search);
    const vip = params.get('vip');
    const client = params.get('client') || params.get('c');
    const exp = parseInt(params.get('exp') || '0', 10);
    const token = params.get('token') || params.get('t');

    if (vip === '1' && client && token) {
      const sec = getCurrentSector();
      const expectedToken = await computeVipToken(sec, client, exp);
      if (expectedToken === token) {
        if (exp > 0 && Date.now() > exp) {
          vipExpired = true;
          vipClient = { client, expired: true, expDate: new Date(exp) };
          try { sessionStorage.removeItem(STORAGE_KEY_VIP); } catch(e) {}
        } else {
          vipExpired = false;
          vipClient = { client, exp, token, sector: sec };
          try {
            sessionStorage.setItem(STORAGE_KEY_VIP, JSON.stringify(vipClient));
          } catch(e) {}
          // Log access asynchronously
          try {
            fetch('/api/demo-stat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sector: sec, abTestName: 'vip_demo_open', abVariant: client.slice(0, 40) })
            }).catch(() => {});
          } catch(e) {}
        }
        applyState();
      }
    }
  }

  // Apply state to DOM
  function applyState() {
    const isUnlocked = window.AerisQDemoAuth.isUnlocked();
    const isSuperAdmin = window.AerisQDemoAuth.isSuperAdmin();
    const isVip = window.AerisQDemoAuth.isVip();
    const isEn = (localStorage.getItem('aerisq_lang') === 'en') || document.documentElement.lang === 'en';

    // 1. Super Admin Presenter Bar
    let saBar = document.getElementById('sa-presenter-bar');
    if (isSuperAdmin) {
      if (!saBar) {
        saBar = document.createElement('div');
        saBar.id = 'sa-presenter-bar';
        saBar.className = 'sa-presenter-bar';
        document.body.insertBefore(saBar, document.body.firstChild);
      }
      saBar.innerHTML = `
        <div class="sa-badge">
          <span class="sa-dot"></span>
          <span>${isEn ? 'PRESENTER MODE' : 'PREZENTAČNÍ REŽIM'}</span>
          <span style="opacity:0.6;font-weight:400">· ${auth.name || 'AerisQ'}</span>
        </div>
        <div class="sa-actions">
          <span style="font-size:10.5px;color:#a1a1aa;margin-right:4px">${isEn ? 'Display mode for call:' : 'Mód zobrazení pro hovor:'}</span>
          <button type="button" class="sa-toggle-btn ${viewMode === 'superadmin' ? 'active' : ''}" onclick="window.AerisQDemoAuth.setViewMode('superadmin')">
            ${isEn ? 'Unlocked' : 'Odemčeno'}
          </button>
          <button type="button" class="sa-toggle-btn ${viewMode === 'public' ? 'active' : ''}" onclick="window.AerisQDemoAuth.setViewMode('public')">
            ${isEn ? 'Public Preview' : 'Veřejný náhled'}
          </button>
          <a href="/admin" style="color:#71717a;text-decoration:none;font-size:11px;margin-left:8px">${isEn ? '← Back to Admin' : '← Zpět do Adminu'}</a>
        </div>
      `;
    } else if (saBar) {
      saBar.remove();
    }

    // 2. VIP Client Bar (For invited prospects)
    let vipBar = document.getElementById('aq-vip-bar');
    let expiredBar = document.getElementById('aq-vip-expired-bar');

    if (isVip && !isSuperAdmin) {
      if (!vipBar) {
        vipBar = document.createElement('div');
        vipBar.id = 'aq-vip-bar';
        vipBar.className = 'aq-vip-bar';
        document.body.insertBefore(vipBar, document.body.firstChild);
      }
      const expDateStr = vipClient.exp > 0 ? new Date(vipClient.exp).toLocaleDateString('cs-CZ') : (isEn ? 'Unlimited' : 'Neomezená');
      vipBar.innerHTML = `
        <div class="aq-vip-left">
          <span class="aq-vip-star" style="display:inline-flex;align-items:center"><svg width="12" height="12" viewBox="0 0 24 24" fill="#34d399"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
          <span class="aq-vip-title">${isEn ? 'VIP ACCESS FOR:' : 'EXKLUZIVNÍ NÁHLED PRO:'} <strong>${escapeHtml(vipClient.client)}</strong></span>
          <span class="aq-vip-pill">● ${isEn ? 'UNLOCKED MODEL' : 'PLNĚ ODEMČENÁ UKÁZKA'}</span>
        </div>
        <div class="aq-vip-right">
          <span class="aq-vip-exp">${isEn ? 'Valid until: ' : 'Platnost do: '}${expDateStr}</span>
          <a href="https://calendly.com/petr-aerisq/aerisq" target="_blank" rel="noopener" class="aq-vip-cta">
            ${isEn ? 'Book Technical Review →' : 'Domluvit hovor k této ukázce →'}
          </a>
        </div>
      `;
    } else if (vipBar) {
      vipBar.remove();
    }

    if (vipExpired && !isSuperAdmin) {
      if (!expiredBar) {
        expiredBar = document.createElement('div');
        expiredBar.id = 'aq-vip-expired-bar';
        expiredBar.className = 'aq-vip-expired-bar';
        document.body.insertBefore(expiredBar, document.body.firstChild);
      }
      expiredBar.innerHTML = `
        <div>
          <strong>${isEn ? 'VIP preview link expired' : 'Platnost VIP odkazu vypršela'}</strong>: ${escapeHtml(vipClient.client)} (${vipClient.expDate ? vipClient.expDate.toLocaleDateString('cs-CZ') : ''})
        </div>
        <a href="https://calendly.com/petr-aerisq/aerisq" target="_blank" rel="noopener" class="aq-vip-expired-cta">
          ${isEn ? 'Request new access link →' : 'Požádat o nový odkaz →'}
        </a>
      `;
    } else if (expiredBar) {
      expiredBar.remove();
    }

    // 3. Anti-Espionage Full Shield for Unauthenticated Visitors
    let shield = document.getElementById('aq-espionage-shield');
    if (!isUnlocked) {
      document.body.classList.add('aq-shield-active');
      if (!shield) {
        shield = document.createElement('div');
        shield.id = 'aq-espionage-shield';
        shield.className = 'aq-espionage-shield';
        document.body.appendChild(shield);
      }
      shield.innerHTML = `
        <div class="aq-espionage-card">
          <div class="aq-espionage-badge">
            <span>🔒</span>
            <span>${isEn ? 'PROTECTED DEMO · CLIENT ACCESS ONLY' : 'NEVEŘEJNÁ UKÁZKA · POUZE PRO KLIENTY'}</span>
          </div>
          <h2 class="aq-espionage-title">
            ${isEn ? 'Interactive demo is protected' : 'Ukázka systémové architektury je zabezpečena'}
          </h2>
          <p class="aq-espionage-desc">
            ${isEn
              ? 'This environment contains proprietary automation workflows and operational logic. Access is reserved for clients during a scheduled 20-minute consultation or via a cryptographically signed VIP link.'
              : 'Tato aplikace obsahuje proprietární automatizační logiku a algoritmy AerisQ. Plný přístup je vyhrazen pro klienty na 20minutové konzultaci nebo pro držitele VIP přístupového odkazu.'}
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:380px;margin-top:4px">
            <a href="https://calendly.com/petr-aerisq/aerisq" target="_blank" rel="noopener" class="aq-espionage-btn-primary">
              <span>${isEn ? 'Book 20-minute consultation →' : 'Domluvit 20 minut s inženýry →'}</span>
            </a>
            <a href="/" class="aq-espionage-btn-secondary">
              ${isEn ? '← Back to AerisQ homepage' : '← Zpět na web AerisQ'}
            </a>
          </div>
          <div class="aq-espionage-footer">
            ${isEn
              ? 'AerisQ Team member? <a href="/admin">Sign in to Admin</a> to unlock Presenter Mode.'
              : 'Člen týmu AerisQ? <a href="/admin">Přihlaste se v Adminu</a> pro odemčení prezentačního režimu.'}
          </div>
        </div>
      `;
    } else {
      document.body.classList.remove('aq-shield-active');
      if (shield) shield.remove();
    }

    // 4. Update locked elements
    document.querySelectorAll('.aq-locked-container').forEach(el => {
      if (isUnlocked) {
        el.classList.remove('is-locked');
      } else {
        el.classList.add('is-locked');
      }
    });

    // 5. Update top public bar note if present
    const noteEl = document.querySelector('.pub-bar .muted-s');
    if (noteEl) {
      if (isSuperAdmin && isUnlocked) {
        noteEl.innerHTML = isEn ? `<b style="color:#34d399">Presenter Mode</b> · mock data` : `<b style="color:#34d399">Prezentační režim</b> · smyšlená data`;
      } else if (isVip) {
        noteEl.innerHTML = isEn ? `<b style="color:#34d399">VIP Preview</b> · unlocked for ${escapeHtml(vipClient.client)}` : `<b style="color:#34d399">VIP náhled</b> · odemčeno pro ${escapeHtml(vipClient.client)}`;
      }
    }
  }

  // Fast modal for locked features
  function openModal(title, desc) {
    const existing = document.getElementById('aq-demo-modal');
    if (existing) existing.remove();

    const isEn = (localStorage.getItem('aerisq_lang') === 'en') || document.documentElement.lang === 'en';
    const caseStudyUrl = getRelevantCaseStudyUrl();
    const m = document.createElement('div');
    m.id = 'aq-demo-modal';
    m.className = 'aq-modal-backdrop';
    m.innerHTML = `
      <div class="aq-modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:8px">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#34d399;font-weight:700">${isEn ? "WE'LL SHOW THIS ON A CALL" : 'UKÁŽEME NA HOVORU'}</span>
          </div>
          <button style="background:none;border:none;color:#71717a;font-size:18px;cursor:pointer" onclick="document.getElementById('aq-demo-modal').remove()" aria-label="Zavřít">&times;</button>
        </div>
        <h3 style="margin:0;font-size:18px;font-weight:700">${title || (isEn ? "We'll walk through this step on a call" : 'Tenhle krok ukážeme na hovoru')}</h3>
        <p style="margin:0;font-size:13px;color:#a1a1aa;line-height:1.5">${desc || (isEn ? "We don't trigger this action in the public demo. We'll walk through it live during an online call using data tailored to your operations." : 'Ve veřejné ukázce tenhle krok nespouštíme. Projdeme ho na online hovoru, nad daty podobnými vašim.')}</p>
        
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">
          <a href="https://calendly.com/petr-aerisq/aerisq" target="_blank" rel="noopener" class="aq-locked-cta" style="justify-content:center;padding:11px 18px;font-size:13px">
            ${isEn ? 'Book 20-min technical call →' : 'Domluvit 20 minut s inženýry →'}
          </a>
          <a href="${caseStudyUrl}" style="color:#a1a1aa;font-size:11.5px;text-align:center;text-decoration:underline">
            ${isEn ? 'or see the detailed showcase' : 'nebo přejít na podrobný popis řešení'}
          </a>
        </div>
      </div>
    `;
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  }

  // Keyboard shortcut: Shift + A toggles the presenter view for logged-in staff
  window.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'A' && window.AerisQDemoAuth.isSuperAdmin()) {
      window.AerisQDemoAuth.toggleViewMode();
    }
  });

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      verifyUrlVipAccessSync();
      applyState();
    });
  } else {
    verifyUrlVipAccessSync();
    applyState();
  }
})();
