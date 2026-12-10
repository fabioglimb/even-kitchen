import { storageSetRaw } from 'even-toolkit/storage'
import type { Recipe, ShoppingItem } from '../types/recipe'
import type { PlannedMeal } from '../contexts/MealPlanContext'
import { addDays, dateKey, mealsOn, startBy, tonight, totalMinutes } from '../utils/meal-plan'

/**
 * Writes the display-ready lines read by the Dashboard card manifest
 * (public/widget/manifest.json → config.*.source.localStorage).
 */
export function buildWidgetLines(meals: PlannedMeal[], recipes: Recipe[], items: ShoppingItem[], now = new Date()): Record<string, string> {
  const info = tonight(meals, recipes, items, now)
  const title = (id: string) => recipes.find((r) => r.id === id)?.title ?? ''

  let next: string
  if (info) {
    const missing = info.missing.length ? `\nStill to buy: ${info.missing.slice(0, 4).map((m) => m.name).join(', ')}` : ''
    next = `${info.recipe.title}\nstart by ${info.startBy} · ${totalMinutes(info.recipe)} min${missing}`
  } else if (mealsOn(meals, now).length > 0) {
    next = "Today's meals are done ✓"
  } else {
    next = 'Nothing planned tonight.\nPlan the week in ER Kitchen.'
  }

  const tomorrow = mealsOn(meals, addDays(now, 1)).map((m) => title(m.recipeId)).filter(Boolean)
  const days: string[] = []
  for (let i = 0; i < 6; i++) {
    const d = addDays(now, i)
    const label = d.toLocaleDateString('en', { weekday: 'short' })
    const dayMeals = mealsOn(meals, d)
    if (dayMeals.length === 0) {
      days.push(`${label}  not planned`)
      continue
    }
    for (const m of dayMeals) {
      const r = recipes.find((x) => x.id === m.recipeId)
      if (!r) continue
      days.push(`${label}  ${m.done ? '✓ ' : ''}${r.title}  ${startBy(m, r)}`)
    }
  }

  let tz = ''
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '' } catch { /* ignore */ }

  return {
    'erk.widget.date': dateKey(now),
    'erk.widget.tz': tz,
    'erk.widget.badge': info ? 'tonight' : '',
    'erk.widget.next': next,
    'erk.widget.week': tomorrow.length ? `Tomorrow: ${tomorrow.join(', ')}` : '',
    'erk.widget.items': days.slice(0, 6).join('\n'),
  }
}

let last: Record<string, string> = {}

export function syncWidget(meals: PlannedMeal[], recipes: Recipe[], items: ShoppingItem[]): void {
  const next = buildWidgetLines(meals, recipes, items)
  for (const [key, value] of Object.entries(next)) {
    if (last[key] !== value) void storageSetRaw(key, value)
  }
  last = next
}
