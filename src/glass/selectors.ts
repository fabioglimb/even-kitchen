import { createGlassScreenRouter } from 'even-toolkit/glass-screen-router';
import type { KitchenSnapshot, KitchenActions } from './shared';
import { recipeListScreen } from './screens/recipe-list';
import { recipeDetailScreen, buildRecipeDetailSplit } from './screens/recipe-detail';
import { cookingScreen, buildCookingSplit } from './screens/cooking';
import { completeScreen } from './screens/complete';
import { shoppingScreen } from './screens/shopping';
import { planScreen } from './screens/plan';
import { cookbooksScreen } from './screens/cookbooks';
import { settingsScreen } from './screens/settings';
import type { GlassNavState, SplitData, StackData } from 'even-toolkit/types';
import { renderTextPageLines } from 'even-toolkit/types';

export type { KitchenSnapshot, KitchenActions };
export { findRecipe, glassRecipes } from './shared';

export const { toDisplayData, onGlassAction } = createGlassScreenRouter<KitchenSnapshot, KitchenActions>({
  'recipe-list': recipeListScreen,
  'recipe-detail': recipeDetailScreen,
  'cooking': cookingScreen,
  'complete': completeScreen,
  'shopping': shoppingScreen,
  'plan': planScreen,
  'cookbooks': cookbooksScreen,
  'settings': settingsScreen,
}, 'recipe-list');

export function toSplitData(snapshot: KitchenSnapshot, nav: GlassNavState): SplitData {
  switch (nav.screen) {
    case 'recipe-detail':
      return buildRecipeDetailSplit(snapshot, nav);
    case 'cooking':
      return buildCookingSplit(snapshot, nav);
    default:
      return { header: '', panes: ['', ''] };
  }
}

/**
 * Tonight home as stacked blocks with their own text brightness (SDK 0.0.14+):
 * "TONIGHT <weekday>" dimmed, tonight's meal and what to buy bright, the
 * separator dimmed, then today's meals, shopping list and recipes bright.
 * Older Even apps show all blocks at full brightness.
 */
export function toStackData(snapshot: KitchenSnapshot, nav: GlassNavState): StackData {
  const { lines } = recipeListScreen.display(snapshot, nav);
  const sepIndex = lines.findIndex((l) => l.style === 'separator');
  const head = sepIndex >= 0 ? lines.slice(0, sepIndex) : lines.slice(0, 1);
  const rest = sepIndex >= 0 ? lines.slice(sepIndex + 1) : lines.slice(1);
  const [title, ...details] = head;
  return {
    blocks: [
      { text: renderTextPageLines(title ? [title] : []), height: 31, brightness: 2 },
      { text: renderTextPageLines(details), height: Math.max(1, details.length) * 27 + 4, brightness: 4 },
      { text: renderTextPageLines(sepIndex >= 0 ? [lines[sepIndex]!] : []), height: 28, brightness: 1 },
      { text: renderTextPageLines(rest), brightness: 4 },
    ],
  };
}
