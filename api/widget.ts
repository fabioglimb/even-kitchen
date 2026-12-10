/**
 * GET /api/widget — data for the ER Kitchen Dashboard card.
 *
 * Everything is computed in the app, which writes display-ready lines to its
 * local storage (erk.widget.*); the Even Realities App maps them into this
 * request. This function picks the lines for today (in the user's time zone):
 * today's keys when they are current, otherwise the matching day from
 * `ahead` (the next 6 days, written by the app), and trims them to the
 * Dashboard limits. No data is stored.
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

interface AheadDay { d?: string; badge?: string; next?: string; week?: string; items?: string }

function aheadFor(raw: string | null, day: string): AheadDay | null {
  if (!raw) return null;
  try {
    const list = JSON.parse(raw.slice(0, 8000)) as unknown;
    if (!Array.isArray(list)) return null;
    const hit = list.find((x): x is AheadDay => !!x && typeof x === 'object' && (x as AheadDay).d === day);
    if (!hit) return null;
    const str = (v: unknown) => (typeof v === 'string' ? v : '');
    return { d: day, badge: str(hit.badge), next: str(hit.next), week: str(hit.week), items: str(hit.items) };
  } catch {
    return null;
  }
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

  const today = todayIn(q.get('tz'));
  if (date !== today) {
    // Lines were written on another day: use the lines the app prepared for today.
    const day = aheadFor(q.get('ahead'), today);
    if (day) {
      return json({
        title: fit(`ER KITCHEN   ${day.badge ?? ''}`.trim()),
        next: fit(day.next ?? ''),
        week: fit(day.week ?? ''),
        items: fit(day.items ?? ''),
      });
    }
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

// Web fetch handler: runs on the shared Cloudflare Worker or any Web-standard host.
export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method not allowed' }, 405);
    return handleGet(request);
  },
};
