const SUPABASE_URL = process.env.SUPABASE_URL || 'https://kwgpwbpgpxztcndhvixe.supabase.co';

function getServiceKey(): string | null {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || null;
}

/** Returns true when the row was saved, false when skipped in local dev (no service key). */
export async function insertRow(table: string, payload: Record<string, unknown>): Promise<boolean> {
  const key = getServiceKey();
  if (!key) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[Supabase Dev Mock] NOT SAVED: insertRow into "${table}" skipped — SUPABASE_SERVICE_ROLE_KEY is missing in .env.local.`);
      return false;
    }
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set in environment.');
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase insert into ${table} failed: ${res.status} ${text}`);
  }
  return true;
}

export async function selectRows<T = Record<string, unknown>>(table: string, query: string): Promise<T[]> {
  const key = getServiceKey();
  if (!key) {
    if (process.env.NODE_ENV === 'development') {
      return [];
    }
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set in environment.');
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase select from ${table} failed: ${res.status} ${text}`);
  }

  return (await res.json()) as T[];
}

