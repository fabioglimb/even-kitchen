/**
 * GET /api/widget — data for the ER Kitchen Dashboard card.
 *
 * Everything is computed in the app, which writes display-ready lines to its
 * local storage (erk.widget.*); the Even Realities App maps them into this
 * request. This function only checks that the lines are from today (in the
 * user's time zone) and trims them to the Dashboard limits. No data is stored.
 */

const MAX_BYTES = 480;

function fit(value: string | null): string {
  const text = (value ?? '').slice(0, 2000);
  const enc = new TextEncoder();
  if (enc.encode(text).length <= MAX_BYTES) return text;
  let out = '';
  for (const ch of text) {
    if (enc.encode(out + ch + '…').length > MAX_BYTES) break;
    out += ch;
  }
  return `${out}…`;
}

function todayIn(tz: string | null): string {
  let timeZone: string | undefined;
  if (tz) {
    try {
      new Intl.DateTimeFormat('en-CA', { timeZone: tz });
      timeZone = tz;
    } catch { /* invalid zone: use UTC */ }
  }
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function handleGet(request: Request): Response {
  const q = new URL(request.url).searchParams;
  const date = q.get('date');
  const badge = q.get('badge') ?? '';

  if (!date) {
    return json({
      title: 'ER KITCHEN',
      next: 'Open ER Kitchen and plan the week.',
      week: '',
      items: 'Open ER Kitchen and plan the week.',
    });
  }

  if (date !== todayIn(q.get('tz'))) {
    // Lines were written on another day: plan and "done" marks are out of date.
    return json({
      title: fit(`ER KITCHEN   ${badge}`.trim()),
      next: 'Open ER Kitchen to see tonight.',
      week: '',
      items: 'Open ER Kitchen to see tonight.',
    });
  }

  return json({
    title: fit(`ER KITCHEN   ${badge}`.trim()),
    next: fit(q.get('next')),
    week: fit(q.get('week')),
    items: fit(q.get('items')),
  });
}

// Vercel Functions, Web handler form.
export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method not allowed' }, 405);
    return handleGet(request);
  },
};
