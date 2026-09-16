// Single source of truth for status/category copy shown to both staff (admin.html) and clients
// (clients.html/portal.html) — these used to be defined separately in each file and had already
// drifted (admin said "Obecný dokument", the client portal said just "Dokument", for the exact
// same category value). Loaded as a plain global via <script src="./shared-constants.js"> before
// each app's own inline script runs — no bundler needed, this project stays "no-build" on purpose.
window.AERISQ_LABELS = {
  docStatus: {
    pending_review: 'Ke schválení',
    approved: 'Schváleno',
    changes_requested: 'Potřebuje úpravy'
  },
  docStatusColor: {
    pending_review: '#a1a1aa',
    approved: '#34d399',
    changes_requested: '#fbbf24'
  },
  docCategory: {
    offer: 'Nabídka',
    contract: 'Smlouva',
    deliverable: 'Výstup',
    invoice_file: 'Faktura',
    general: 'Obecný dokument'
  },
  invoiceStatus: {
    unpaid: 'Nezaplaceno',
    paid: 'Zaplaceno'
  },
  phase: {
    1: 'Discovery',
    2: 'Engineering',
    3: 'Deployment'
  }
};
