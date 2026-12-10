// Generates public/widget/{manifest,layout,fixture}.json for the ER Kitchen
// Dashboard card. Run with `npm run widget`; defineWidget() validates the files
// against the Even Hub limits and fails loudly before packaging.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineWidget } from 'even-toolkit/widget';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// WIDGET_BASE_URL may be a bare host (https://g2hub-staging.f3tch.net), which
// gets /hub/kitchen appended, or a full base path.
function resolveBase(value) {
  const url = new URL(value || 'https://g2hub.f3tch.net');
  const path = url.pathname.replace(/\/+$/, '');
  return `${url.origin}${path || '/hub/kitchen'}`;
}
const BASE = resolveBase(process.env.WIDGET_BASE_URL);

const text = (containerID, containerName, xPosition, yPosition, width, height, content) =>
  ({ containerID, containerName, xPosition, yPosition, width, height, content });

const layout = {
  card: {
    containerTotalNum: 3,
    textObject: [
      text(1, 'title', 0, 0, 352, 28, 'ER KITCHEN'),
      text(2, 'next', 0, 40, 352, 140, 'Loading...'),
      text(3, 'week', 0, 224, 352, 56, ''),
    ],
    imageObject: [],
  },
  expanded: {
    containerTotalNum: 3,
    textObject: [
      text(1, 'title', 0, 0, 576, 28, 'ER KITCHEN'),
      text(2, 'items', 0, 40, 576, 168, 'Loading...'),
      text(3, 'week', 0, 232, 576, 28, ''),
    ],
    imageObject: [],
  },
};

const sample = {
  title: 'ER KITCHEN   tonight',
  next: 'Risotto ai funghi\nstart by 19:35 · 25 min\nStill to buy: mushrooms, stock',
  week: 'Tomorrow: Pollo al limone',
  items: 'Wed  Risotto ai funghi  19:35\nThu  Pollo al limone  19:20\nFri  not planned\nSat  Pizza Margherita  18:00',
};

const key = (name) => ({ type: 'string', source: { localStorage: `erk.widget.${name}` } });

const widget = defineWidget({
  layout,
  manifest: {
    layout: 'layout.json',
    config: {
      date: key('date'),
      tz: key('tz'),
      badge: key('badge'),
      next: key('next'),
      week: key('week'),
      items: key('items'),
      ahead: key('ahead'),
    },
    interval: { seconds: 600 },
    data: {
      interval: 600,
      endpoint: `${BASE}/widget`,
      request: {
        method: 'GET',
        url: `${BASE}/widget`,
        query: {
          date: { from: 'config.date' },
          tz: { from: 'config.tz' },
          badge: { from: 'config.badge' },
          next: { from: 'config.next' },
          week: { from: 'config.week' },
          items: { from: 'config.items' },
          ahead: { from: 'config.ahead' },
        },
      },
      responseMap: { title: '$.title', next: '$.next', week: '$.week', items: '$.items' },
    },
    defaultData: {
      config: { date: '', tz: 'Europe/Rome', badge: '', next: '', week: '', items: '', ahead: '' },
      response: sample,
    },
    bindings: {
      title: { from: 'data.title' },
      next: { from: 'data.next' },
      week: { from: 'data.week' },
      items: { from: 'data.items' },
    },
  },
  fixture: sample,
});

const out = resolve(root, 'public/widget');
mkdirSync(out, { recursive: true });
for (const [name, body] of Object.entries(widget.files)) writeFileSync(resolve(out, name), body);
for (const issue of widget.issues) console.warn(`${issue.level}: ${issue.path}: ${issue.message}`);
console.log(`widget files written to ${out}`);
