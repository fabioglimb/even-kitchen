import type { GlassScreen } from 'even-toolkit/glass-screen-router';
import { moveHighlight } from 'even-toolkit/glass-nav';
import { buildScrollableList } from 'even-toolkit/glass-display-builders';
import { line } from 'even-toolkit/types';
import { truncate } from 'even-toolkit/text-utils';
import type { KitchenSnapshot, KitchenActions } from '../shared';
import { t } from '../../utils/i18n';
import { addDays } from '../../utils/meal-plan';
import { dateKey } from '../../contexts/MealPlanContext';

/** The next 7 days of planned meals, oldest first. */
function weekMeals(snapshot: KitchenSnapshot) {
  const from = dateKey(new Date());
  const to = dateKey(addDays(new Date(), 6));
  return snapshot.meals
    .filter((m) => m.date >= from && m.date <= to && snapshot.recipes.some((r) => r.id === m.recipeId))
    .sort((a, b) => (a.date + a.eatAt).localeCompare(b.date + b.eatAt));
}

function dayLabel(date: string, snapshot: KitchenSnapshot): string {
  const lang = snapshot.language;
  if (date === dateKey(new Date())) return t('plan.today', lang);
  if (date === dateKey(addDays(new Date(), 1))) return t('plan.tomorrow', lang);
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y!, m! - 1, d!).toLocaleDateString(lang, { weekday: 'short' });
}

export const planScreen: GlassScreen<KitchenSnapshot, KitchenActions> = {
  display(snapshot, nav) {
    const lang = snapshot.language;
    const header = line(t('plan.title', lang).toUpperCase(), 'normal');
    const sep = line('', 'separator');
    const meals = weekMeals(snapshot);
    if (meals.length === 0) return { lines: [header, sep, line(`  ${t('glass.planEmpty', lang)}`, 'normal')] };
    const list = buildScrollableList({
      items: meals,
      highlightedIndex: nav.highlightedIndex,
      maxVisible: 7,
      formatter: (m) => {
        const recipe = snapshot.recipes.find((r) => r.id === m.recipeId)!;
        return truncate(`${m.done ? '●' : '○'} ${dayLabel(m.date, snapshot)} ${m.eatAt}  ${recipe.title}  ${m.servings}p`, 54);
      },
    });
    return { lines: [header, sep, ...list] };
  },

  action(action, nav, snapshot, ctx) {
    const meals = weekMeals(snapshot);
    if (action.type === 'HIGHLIGHT_MOVE') {
      return { ...nav, highlightedIndex: moveHighlight(nav.highlightedIndex, action.direction, meals.length - 1) };
    }
    if (action.type === 'SELECT_HIGHLIGHTED') {
      const meal = meals[nav.highlightedIndex];
      if (meal) ctx.navigate(`/recipe/${meal.recipeId}`);
      return { ...nav, highlightedIndex: 0 };
    }
    if (action.type === 'GO_BACK') ctx.navigate('/');
    return nav;
  },
};
