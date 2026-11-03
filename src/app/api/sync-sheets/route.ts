import { NextResponse } from 'next/server';
import { syncLeadToGoogleSheets, SheetLeadPayload } from '@/server/googleSheets';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SheetLeadPayload;
    if (!body || !body.email) {
      return NextResponse.json({ error: 'invalid_payload', message: 'E-mail is required' }, { status: 400 });
    }

    const success = await syncLeadToGoogleSheets(body);
    return NextResponse.json({
      ok: true,
      synced: success,
      message: success
        ? 'Lead was successfully sent to Google Sheets'
        : 'Webhook URL not configured or dispatch pending. Check GOOGLE_SHEETS_WEBHOOK_URL.',
    });
  } catch (err) {
    return NextResponse.json({ error: 'dispatch_failed', details: String(err) }, { status: 500 });
  }
}

