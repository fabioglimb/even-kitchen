import type { GlassScreen } from 'even-toolkit/glass-screen-router';
import { moveHighlight } from 'even-toolkit/glass-nav';
import { buildScrollableList } from 'even-toolkit/glass-display-builders';
import { line } from 'even-toolkit/types';
import { truncate } from 'even-toolkit/text-utils';
import type { KitchenSnapshot, KitchenActions } from '../shared';
import { glassRecipes } from '../shared';
import { t } from '../../utils/i18n';

type Row = { kind: 'book'; id: string; label: string } | { kind: 'recipe'; id: string; label: string };

/** The cookbook opened with a tap: its recipes are listed under it. */
let openBook: string | null = null;

// Emoji and flags are not in the glasses font.
const plain = (s: string) => s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').trim();

function rows(snapshot: KitchenSnapshot): Row[] {
  const active = glassRecipes(snapshot);
  const out: Row[] = [];
  for (const book of snapshot.collections ?? []) {
    const recipes = book.recipeIds.map((id) => active.find((r) => r.id === id)).filter((r): r is NonNullable<typeof r> => r != null);
    const open = openBook === book.id;
    out.push({ kind: 'book', id: book.id, label: `${open ? '-' : '+'} ${plain(book.name)} (${recipes.length})` });
    if (open) for (const r of recipes) out.push({ kind: 'recipe', id: r.id, label: `  ${r.title}` });
  }
  return out;
}

export const cookbooksScreen: GlassScreen<KitchenSnapshot, KitchenActions> = {
  display(snapshot, nav) {
    const lang = snapshot.language;
    const header = line(t('cookbooks.title', lang).toUpperCase(), 'normal');
    const sep = line('', 'separator');
    const list = rows(snapshot);
    if (list.length === 0) return { lines: [header, sep, line(`  ${t('glass.cookbooksEmpty', lang)}`, 'normal')] };
    return {
      lines: [header, sep, ...buildScrollableList({
        items: list,
        highlightedIndex: nav.highlightedIndex,
        maxVisible: 7,
        formatter: (row) => truncate(row.label, 54),
      })],
    };
  },

  action(action, nav, snapshot, ctx) {
    const list = rows(snapshot);
    if (action.type === 'HIGHLIGHT_MOVE') {
      return { ...nav, highlightedIndex: moveHighlight(nav.highlightedIndex, action.direction, list.length - 1) };
    }
    if (action.type === 'SELECT_HIGHLIGHTED') {
      const row = list[nav.highlightedIndex];
      if (row?.kind === 'recipe') {
        ctx.navigate(`/recipe/${row.id}`);
        return { ...nav, highlightedIndex: 0 };
      }
      if (row?.kind === 'book') openBook = openBook === row.id ? null : row.id;
      return { ...nav };
    }
    if (action.type === 'GO_BACK') {
      openBook = null;
      ctx.navigate('/');
    }
    return nav;
  },
};
