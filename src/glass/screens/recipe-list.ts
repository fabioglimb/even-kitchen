import type { GlassAction, GlassNavState } from 'even-toolkit/types';
import { line } from 'even-toolkit/types';
import type { GlassScreen } from 'even-toolkit/glass-screen-router';
import { moveHighlight } from 'even-toolkit/glass-nav';
import { buildScrollableList } from 'even-toolkit/glass-display-builders';
import { truncate } from 'even-toolkit/text-utils';
import type { Recipe, Collection } from '../../types/recipe';
import type { KitchenSnapshot, KitchenActions } from '../shared';
import { glassRecipes } from '../shared';
import { t } from '../../utils/i18n';
import { addDays, mealsOn, tonight, totalMinutes } from '../../utils/meal-plan';

/** Map recipe id → collection emoji for display. */
function buildCollectionEmojiMap(collections: Collection[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const col of collections) {
    for (const id of col.recipeIds) {
      if (!map.has(id)) map.set(id, col.emoji);
    }
  }
  return map;
}

/** Order recipes: collection recipes first (grouped), then the rest. */
function orderedRecipes(snapshot: KitchenSnapshot): Recipe[] {
  const active = glassRecipes(snapshot);
  const collections = snapshot.collections ?? [];
  if (collections.length === 0) return active;

  const result: Recipe[] = [];
  const placed = new Set<string>();

  for (const col of collections) {
    for (const id of col.recipeIds) {
      const r = active.find((a) => a.id === id);
      if (r && !placed.has(r.id)) {
        result.push(r);
        placed.add(r.id);
      }
    }
  }

  for (const r of active) {
    if (!placed.has(r.id)) result.push(r);
  }

  return result;
}

type HomeItem =
  | { kind: 'meal'; recipe: Recipe; label: string }
  | { kind: 'shopping'; label: string }
  | { kind: 'recipe'; recipe: Recipe; label: string };

/**
 * Home items: today's planned meals first, then the shopping list (when it has
 * items), then all recipes. display() and action() share this list so the
 * highlighted index always maps to what the user sees.
 */
function homeItems(snapshot: KitchenSnapshot, now = new Date()): HomeItem[] {
  const items: HomeItem[] = [];
  for (const meal of mealsOn(snapshot.meals, now)) {
    const recipe = snapshot.recipes.find((r) => r.id === meal.recipeId);
    if (!recipe) continue;
    items.push({ kind: 'meal', recipe, label: `${meal.done ? '\u25CF' : '\u25CB'} ${meal.eatAt}  ${recipe.title}  ${meal.servings}p` });
  }
  const total = snapshot.shoppingItems.length;
  if (total > 0) {
    const checked = snapshot.shoppingItems.filter((i) => i.checked).length;
    items.push({ kind: 'shopping', label: `${t('glass.menuShopping', snapshot.language)}  ${checked}/${total}` });
  }
  const emojiMap = buildCollectionEmojiMap(snapshot.collections ?? []);
  for (const r of orderedRecipes(snapshot)) {
    const star = snapshot.favoriteIds.includes(r.id) ? '\u2605 ' : '';
    // Flags (regional indicator pairs) are not in the glasses font.
    const colEmoji = emojiMap.get(r.id)?.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').trim();
    items.push({ kind: 'recipe', recipe: r, label: `${star}${colEmoji ? `${colEmoji} ` : ''}${r.title}` });
  }
  return items;
}

function tonightLines(snapshot: KitchenSnapshot, now: Date) {
  const lang = snapshot.language;
  const weekday = now.toLocaleDateString(lang, { weekday: 'long' }).toUpperCase();
  const info = tonight(snapshot.meals, snapshot.recipes, snapshot.shoppingItems, now);
  const lines = [line(truncate(`${t('tonight.title', lang).toUpperCase()}  ${weekday}`, 54), 'normal')];
  if (info) {
    const mins = totalMinutes(info.recipe);
    lines.push(line(truncate(`${info.recipe.title} \u00B7 ${mins} min \u00B7 ${t('plan.startBy', lang)} ${info.startBy}`, 54), 'meta'));
    if (info.missing.length > 0) {
      lines.push(line(truncate(`${t('tonight.missing', lang)}: ${info.missing.map((m) => m.name).join(', ')}`, 54), 'meta'));
    }
  } else {
    const tomorrow = mealsOn(snapshot.meals, addDays(now, 1))
      .map((m) => snapshot.recipes.find((r) => r.id === m.recipeId)?.title)
      .filter(Boolean);
    lines.push(line(truncate(tomorrow.length ? `${t('plan.tomorrow', lang)}: ${tomorrow.join(', ')}` : t('tonight.planWeekShort', lang), 54), 'meta'));
  }
  return lines;
}

export const recipeListScreen: GlassScreen<KitchenSnapshot, KitchenActions> = {
  display(snapshot, nav) {
    const now = new Date();
    const head = tonightLines(snapshot, now);
    const sep = line('', 'separator');
    const items = homeItems(snapshot, now);
    const menuLines = buildScrollableList({
      items,
      highlightedIndex: nav.highlightedIndex,
      maxVisible: 8 - head.length,
      formatter: (item) => truncate(item.label, 54),
    });
    return { lines: [...head, sep, ...menuLines] };
  },

  action(action, nav, snapshot, ctx) {
    const items = homeItems(snapshot);
    if (action.type === 'HIGHLIGHT_MOVE') {
      return { ...nav, highlightedIndex: moveHighlight(nav.highlightedIndex, action.direction, items.length - 1) };
    }
    if (action.type === 'SELECT_HIGHLIGHTED') {
      const item = items[nav.highlightedIndex];
      if (!item) return nav;
      if (item.kind === 'shopping') ctx.navigate('/shopping');
      else ctx.navigate(`/recipe/${item.recipe.id}`);
      return nav;
    }
    return nav;
  },
};
