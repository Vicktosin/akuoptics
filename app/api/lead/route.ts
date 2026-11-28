import { NextResponse } from 'next/server';

/**
 * Receives "Send me the full audit" requests from /audit.
 *
 * Delivery: set LEAD_WEBHOOK_URL (for example a Zapier, Make or Slack webhook,
 * or your CRM's intake URL) and each lead is POSTed there as JSON. Until it is
 * set, the endpoint refuses leads with 503 so the form shows its "did not send,
 * email us" message instead of telling the visitor it worked.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SYSTEMS = new Set(['Optix', 'Ocuco (Acuitas)', 'Optinet (FLEX or NOVA)', 'Optisoft', 'i-Clarity', 'Opticabase', 'Blink OMS', 'XEYEX', 'Paper records', 'Something else']);

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const lead = {
    practice: clean(body.practice),
    name: clean(body.name),
    email: clean(body.email, 254),
    system: clean(body.system, 60),
  };
  if (!lead.practice || !lead.name || !EMAIL.test(lead.email) || !SYSTEMS.has(lead.system)) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.error('[lead] LEAD_WEBHOOK_URL is not set; lead not delivered');
    return NextResponse.json({ error: 'Lead delivery is not configured' }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, source: 'akuoptics.co.uk/audit', receivedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error('[lead] delivery failed', err);
    return NextResponse.json({ error: 'Could not deliver lead' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
