import { storageSetRaw } from 'even-toolkit/storage'
import type { Recipe, ShoppingItem } from '../types/recipe'
import type { PlannedMeal } from '../contexts/MealPlanContext'
import { addDays, dateKey, mealsOn, startBy, tonight, totalMinutes } from '../utils/meal-plan'

/**
 * Writes the display-ready lines read by the Dashboard card manifest
 * (public/widget/manifest.json → config.*.source.localStorage).
 *
 * Besides today's lines, `erk.widget.ahead` holds the lines for the next
 * 6 days, so the card shows the right meal after midnight even when the app
 * has not been opened.
 */
interface DayLines {
  badge: string
  next: string
  week: string
  items: string
}

const AHEAD_DAYS = 6

function linesFor(meals: PlannedMeal[], recipes: Recipe[], items: ShoppingItem[], now: Date): DayLines {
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

  return {
    badge: info ? 'tonight' : '',
    next,
    week: tomorrow.length ? `Tomorrow: ${tomorrow.join(', ')}` : '',
    items: days.slice(0, 6).join('\n'),
  }
}

export function buildWidgetLines(meals: PlannedMeal[], recipes: Recipe[], items: ShoppingItem[], now = new Date()): Record<string, string> {
  const today = linesFor(meals, recipes, items, now)
  const ahead: Array<{ d: string } & DayLines> = []
  for (let i = 1; i <= AHEAD_DAYS; i++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12)
    const l = linesFor(meals, recipes, items, day)
    ahead.push({ d: dateKey(day), ...l, items: l.items.split('\n').slice(0, 4).join('\n') })
  }

  let tz = ''
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '' } catch { /* ignore */ }

  return {
    'erk.widget.date': dateKey(now),
    'erk.widget.tz': tz,
    'erk.widget.badge': today.badge,
    'erk.widget.next': today.next,
    'erk.widget.week': today.week,
    'erk.widget.items': today.items,
    'erk.widget.ahead': JSON.stringify(ahead),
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
