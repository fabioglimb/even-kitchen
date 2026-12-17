import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { storageGet, storageSet } from '../data/bridge-storage'
import { generateId } from '../utils/format'

/** One recipe planned on one day. */
export interface PlannedMeal {
  id: string
  /** Local date YYYY-MM-DD */
  date: string
  recipeId: string
  servings: number
  /** HH:MM when you want to eat; used to say when to start cooking. */
  eatAt: string
  done?: boolean
}

const STORAGE_KEY = 'even-kitchen:meal-plan'
/** Plans older than this many days are dropped on load. */
const KEEP_DAYS = 28

interface MealPlanContextValue {
  meals: PlannedMeal[]
  loaded: boolean
  planMeal: (meal: Omit<PlannedMeal, 'id'>) => void
  updateMeal: (meal: PlannedMeal) => void
  removeMeal: (id: string) => void
  setMealDone: (id: string, done: boolean) => void
}

const MealPlanContext = createContext<MealPlanContextValue | null>(null)

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function sortMeals(meals: PlannedMeal[]): PlannedMeal[] {
  return [...meals].sort((a, b) => a.date.localeCompare(b.date) || a.eatAt.localeCompare(b.eatAt))
}

export function MealPlanProvider({ children }: { children: ReactNode }) {
  const [meals, setMeals] = useState<PlannedMeal[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    storageGet<PlannedMeal[]>(STORAGE_KEY, []).then((stored) => {
      const cutoff = new Date()
      cutoff.setDate(cutoff.getDate() - KEEP_DAYS)
      const min = dateKey(cutoff)
      setMeals(sortMeals((stored ?? []).filter((m) => m.date >= min)))
      setLoaded(true)
    })
  }, [])

  // Persist only explicit changes (never the initial load, to avoid overwriting
  // stored data after a transient empty read).
  const commit = useCallback((update: (prev: PlannedMeal[]) => PlannedMeal[]) => {
    setMeals((prev) => {
      const next = sortMeals(update(prev))
      storageSet(STORAGE_KEY, next)
      return next
    })
  }, [])

  const planMeal = useCallback((meal: Omit<PlannedMeal, 'id'>) => {
    commit((prev) => [...prev, { ...meal, id: generateId() }])
  }, [commit])

  const updateMeal = useCallback((meal: PlannedMeal) => {
    commit((prev) => prev.map((m) => (m.id === meal.id ? meal : m)))
  }, [commit])

  const removeMeal = useCallback((id: string) => {
    commit((prev) => prev.filter((m) => m.id !== id))
  }, [commit])

  const setMealDone = useCallback((id: string, done: boolean) => {
    commit((prev) => prev.map((m) => (m.id === id ? { ...m, done } : m)))
  }, [commit])

  return (
    <MealPlanContext.Provider value={{ meals, loaded, planMeal, updateMeal, removeMeal, setMealDone }}>
      {children}
    </MealPlanContext.Provider>
  )
}

export function useMealPlan() {
  const ctx = useContext(MealPlanContext)
  if (!ctx) throw new Error('useMealPlan must be used within MealPlanProvider')
  return ctx
}
