/**
 * AerisQ Demo Super Admin Gate & Presenter Engine
 * 
 * Provides:
 * 1. Presenter mode for AerisQ staff, enabled only by logging into /admin as a super admin
 *    (admin.html writes aerisq_superadmin_auth after a real Supabase login, logout removes it).
 * 2. Visual locking of a few demo steps that we walk through on a call instead.
 * 3. Live Presenter Toggle for client sales calls (switch between Public Locked and Unlocked).
 *
 * This is a presentation convenience, not access control: all demo data is fictional and ships
 * in the page source either way. There is deliberately no password or URL key in this file.
 */

(function() {
  const STORAGE_KEY_AUTH = 'aerisq_superadmin_auth';
  const STORAGE_KEY_SESSION = 'aerisq_admin_session';
  const STORAGE_KEY_VIEW_MODE = 'aerisq_demo_view_mode'; // 'superadmin' | 'public'

  function getStoredAuth() {
    try {
      // Both are written by admin.html after a real login and removed on logout.
      const sa = JSON.parse(localStorage.getItem(STORAGE_KEY_AUTH) || 'null');
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY_SESSION) || 'null');
      if (sa && sa.role === 'super_admin' && s && s.access_token) {
        return { isSuperAdmin: true, email: sa.email, name: sa.name || 'AerisQ' };
      }
    } catch (e) {}
    return null;
  }

  const auth = getStoredAuth();
  let viewMode = localStorage.getItem(STORAGE_KEY_VIEW_MODE) || (auth ? 'superadmin' : 'public');

  window.AerisQDemoAuth = {
    auth,
    isSuperAdmin: () => !!auth,
    isUnlocked: () => !!auth && viewMode === 'superadmin',
    getViewMode: () => viewMode,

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

    /* Modal */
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
  `;
  document.head.appendChild(style);

  // Apply state to DOM
  function applyState() {
    const isUnlocked = window.AerisQDemoAuth.isUnlocked();
    const isSuperAdmin = window.AerisQDemoAuth.isSuperAdmin();

    // 1. Update Presenter Bar
    const isEn = (localStorage.getItem('aerisq_lang') === 'en') || document.documentElement.lang === 'en';
    let bar = document.getElementById('sa-presenter-bar');
    if (isSuperAdmin) {
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'sa-presenter-bar';
        bar.className = 'sa-presenter-bar';
        document.body.insertBefore(bar, document.body.firstChild);
      }
      bar.innerHTML = `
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
          <a href="/admin.html" style="color:#71717a;text-decoration:none;font-size:11px;margin-left:8px">${isEn ? '← Back to Admin' : '← Zpět do Adminu'}</a>
        </div>
      `;
    } else if (bar) {
      bar.remove();
    }

    // 2. Update locked elements
    document.querySelectorAll('.aq-locked-container').forEach(el => {
      if (isUnlocked) {
        el.classList.remove('is-locked');
      } else {
        el.classList.add('is-locked');
      }
    });

    // 3. Update top public bar note if present
    const noteEl = document.querySelector('.pub-bar .muted-s');
    if (noteEl && isUnlocked) {
      noteEl.innerHTML = isEn ? `<b style="color:#34d399">Presenter Mode</b> · mock data` : `<b style="color:#34d399">Prezentační režim</b> · smyšlená data`;
    }
  }

  // Fast modal for locked features or Super Admin login
  function openModal(title, desc) {
    const existing = document.getElementById('aq-demo-modal');
    if (existing) existing.remove();

    const isEn = (localStorage.getItem('aerisq_lang') === 'en') || document.documentElement.lang === 'en';
    const m = document.createElement('div');
    m.id = 'aq-demo-modal';
    m.className = 'aq-modal-backdrop';
    m.innerHTML = `
      <div class="aq-modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:18px">🔒</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#34d399;font-weight:700">${isEn ? "WE'LL SHOW THIS ON A CALL" : 'UKÁŽEME NA HOVORU'}</span>
          </div>
          <button style="background:none;border:none;color:#71717a;font-size:18px;cursor:pointer" onclick="document.getElementById('aq-demo-modal').remove()">✕</button>
        </div>
        <h3 style="margin:0;font-size:18px;font-weight:700">${title || (isEn ? "We'll walk through this step on a call" : 'Tenhle krok ukážeme na hovoru')}</h3>
        <p style="margin:0;font-size:13px;color:#a1a1aa;line-height:1.5">${desc || (isEn ? "We don't trigger this action in the public demo. We'll walk through it live during an online call using data tailored to your operations." : 'Ve veřejné ukázce tenhle krok nespouštíme. Projdeme ho na online hovoru, nad daty podobnými vašim.')}</p>
        
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">
          <a href="/#audit" class="aq-locked-cta" style="justify-content:center;padding:11px 18px;font-size:13px">
            ${isEn ? 'Book 20-min technical call ➔' : 'Domluvit 20min online technický hovor ➔'}
          </a>
          <a href="/admin" style="color:#71717a;font-size:11px;text-align:center;text-decoration:underline">
            ${isEn ? 'AerisQ team member? Sign in to Admin' : 'Jste z AerisQ? Přihlaste se v administraci'}
          </a>
        </div>
      </div>
    `;
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  }

  // Kept for older markup that still calls it: there is no password any more, staff log in via /admin.
  window.promptSuperAdminLogin = function() { window.location.href = '/admin'; };

  // Keyboard shortcut: Shift + A toggles the presenter view for logged-in staff
  window.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'A' && window.AerisQDemoAuth.isSuperAdmin()) {
      window.AerisQDemoAuth.toggleViewMode();
    }
  });

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyState);
  } else {
    applyState();
  }
})();
