import type { Recipe, ShoppingItem } from '../types/recipe'
import { dateKey, type PlannedMeal } from '../contexts/MealPlanContext'

export { dateKey }

export function addDays(date: Date, days: number): Date {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

export function mealsOn(meals: PlannedMeal[], date: Date): PlannedMeal[] {
  const key = dateKey(date)
  return meals.filter((m) => m.date === key)
}

/** HH:MM minus minutes, clamped to the same day. */
export function minusMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(':').map(Number)
  const total = Math.max(0, (h ?? 0) * 60 + (m ?? 0) - Math.max(0, minutes))
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function totalMinutes(recipe: Recipe): number {
  return (recipe.prepTime || 0) + (recipe.cookTime || 0)
}

/** When to start cooking to eat at `meal.eatAt`. */
export function startBy(meal: PlannedMeal, recipe: Recipe): string {
  return minusMinutes(meal.eatAt, totalMinutes(recipe))
}

/**
 * Still-to-buy items for a recipe: unchecked shopping items added from it, or
 * whose name matches one of its ingredients.
 */
export function missingFor(recipe: Recipe, items: ShoppingItem[]): ShoppingItem[] {
  const names = new Set(recipe.ingredients.map((i) => i.name.trim().toLowerCase()))
  return items.filter((it) => !it.checked && (it.recipeId === recipe.id || names.has(it.name.trim().toLowerCase())))
}

export interface TonightInfo {
  meal: PlannedMeal
  recipe: Recipe
  startBy: string
  missing: ShoppingItem[]
}

/** The next meal to cook today (first not done), with its recipe. */
export function tonight(meals: PlannedMeal[], recipes: Recipe[], items: ShoppingItem[], now = new Date()): TonightInfo | null {
  const today = mealsOn(meals, now)
  const meal = today.find((m) => !m.done) ?? null
  if (!meal) return null
  const recipe = recipes.find((r) => r.id === meal.recipeId)
  if (!recipe) return null
  return { meal, recipe, startBy: startBy(meal, recipe), missing: missingFor(recipe, items) }
}

/** Planned, not-done meals from today on: what the shopping list should cover. */
export function upcomingMeals(meals: PlannedMeal[], now = new Date(), days = 7): PlannedMeal[] {
  const from = dateKey(now)
  const to = dateKey(addDays(now, days - 1))
  return meals.filter((m) => !m.done && m.date >= from && m.date <= to)
}
