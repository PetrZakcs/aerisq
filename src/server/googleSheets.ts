/**
 * Google Sheets integration for AerisQ leads and audit inquiries.
 *
 * To connect a Google Sheet:
 * 1. Open your Google Sheet.
 * 2. Click Extensions (Rozšíření) > Apps Script.
 * 3. Paste the following snippet:
 *
 *    function doPost(e) {
 *      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *      var data = JSON.parse(e.postData.contents);
 *      sheet.appendRow([
 *        new Date().toISOString(),
 *        data.type || 'lead',
 *        data.name || '',
 *        data.company || '',
 *        data.email || '',
 *        data.phone || '',
 *        data.focus || '',
 *        data.budget || '',
 *        data.roi_saved_yearly ? (data.roi_saved_yearly + ' ' + (data.roi_currency || 'CZK')) : '',
 *        data.problem || data.notes || '',
 *        data.source || 'aerisq.cz'
 *      ]);
 *      return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(ContentService.MimeType.JSON);
 *    }
 *
 * 4. Click Deploy (Nasadit) > New deployment (Nové nasazení) > Web app.
 *    Set "Execute as": Me (Já).
 *    Set "Who has access": Anyone (Kdokoli).
 * 5. Copy the generated Web App URL and add it to your .env:
 *    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

export interface SheetLeadPayload {
  type: 'audit_request' | 'demo_lead' | 'contact' | 'career_application';
  name?: string | null;
  email?: string | null;
  company?: string | null;
  phone?: string | null;
  website?: string | null;
  focus?: string | null;
  budget?: string | null;
  problem?: string | null;
  notes?: string | null;
  roi_saved_yearly?: number | null;
  roi_currency?: string | null;
  source?: string | null;
  [key: string]: unknown;
}

export async function syncLeadToGoogleSheets(payload: SheetLeadPayload): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[GoogleSheets] GOOGLE_SHEETS_WEBHOOK_URL not configured. Lead payload ready for sync:', payload.type, payload.email);
    }
    return false;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      // Google Apps Script redirects with 302, fetch handles follow automatically
      redirect: 'follow',
    });

    if (!res.ok) {
      console.warn('[GoogleSheets] Sync returned non-200 status:', res.status);
      return false;
    }

    return true;
  } catch (err) {
    console.error('[GoogleSheets] Failed to dispatch webhook to Google Sheets:', err);
    return false;
  }
}
