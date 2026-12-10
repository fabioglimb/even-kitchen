import { useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { Button, Card, Dialog, Select, Toast, TimePicker, useDrawerHeader } from "even-toolkit/web"
import { IcNavShopping } from "even-toolkit/web/icons/svg-icons"
import { useRecipeContext } from "../contexts/RecipeContext"
import { useShoppingContext } from "../contexts/ShoppingContext"
import { useMealPlan, type PlannedMeal } from "../contexts/MealPlanContext"
import { useTranslation } from "../hooks/useTranslation"
import { addDays, dateKey, startBy, upcomingMeals } from "../utils/meal-plan"

const DAYS_SHOWN = 7

function parseTime(value: string): { hour: number; minute: number } {
  const [h, m] = value.split(":").map(Number)
  return { hour: Number.isFinite(h) ? h! : 19, minute: Number.isFinite(m) ? m! : 30 }
}

function toTime(value: { hour: number; minute: number }): string {
  return `${String(value.hour).padStart(2, "0")}:${String(value.minute).padStart(2, "0")}`
}

export function MealPlan() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { t, lang } = useTranslation()
  const { recipes } = useRecipeContext()
  const { addFromRecipe } = useShoppingContext()
  const { meals, planMeal, updateMeal, removeMeal, setMealDone } = useMealPlan()

  const activeRecipes = useMemo(() => recipes.filter((r) => !r.archived), [recipes])
  const today = new Date()
  const days = Array.from({ length: DAYS_SHOWN }, (_, i) => addDays(today, i))

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<PlannedMeal | null>(null)
  const [date, setDate] = useState(dateKey(today))
  const [recipeId, setRecipeId] = useState("")
  const [servings, setServings] = useState(2)
  const [eatAt, setEatAt] = useState({ hour: 19, minute: 30 })
  const [timeOpen, setTimeOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  function openAdd(day: Date, preset?: string) {
    const recipe = activeRecipes.find((r) => r.id === preset) ?? activeRecipes[0]
    setEditing(null)
    setDate(dateKey(day))
    setRecipeId(recipe?.id ?? "")
    setServings(recipe?.servings ?? 2)
    setEatAt({ hour: 19, minute: 30 })
    setDialogOpen(true)
  }

  function openEdit(meal: PlannedMeal) {
    setEditing(meal)
    setDate(meal.date)
    setRecipeId(meal.recipeId)
    setServings(meal.servings)
    setEatAt(parseTime(meal.eatAt))
    setDialogOpen(true)
  }

  // /plan?add=<recipeId> opens the dialog for today (from the recipe screen).
  useEffect(() => {
    const add = params.get("add")
    if (add) {
      openAdd(today, add)
      params.delete("add")
      setParams(params, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  function save() {
    if (!recipeId) return
    const data = { date, recipeId, servings, eatAt: toTime(eatAt) }
    if (editing) updateMeal({ ...editing, ...data })
    else planMeal(data)
    setDialogOpen(false)
  }

  function addWeekToShopping() {
    const upcoming = upcomingMeals(meals, today, DAYS_SHOWN)
    let added = 0
    for (const meal of upcoming) {
      const recipe = recipes.find((r) => r.id === meal.recipeId)
      if (!recipe) continue
      addFromRecipe(recipe.id, recipe.title, recipe.ingredients, recipe.servings, meal.servings)
      added += 1
    }
    setTimeout(() => setToast(null), 2500)
    setToast(added > 0 ? t("plan.addedToShopping").replace("{n}", String(added)) : t("plan.nothingToAdd"))
  }

  useDrawerHeader({ title: t("plan.title") })

  const dayLabel = (d: Date, i: number) => {
    if (i === 0) return t("plan.today")
    if (i === 1) return t("plan.tomorrow")
    return d.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "short" })
  }

  const plannedCount = upcomingMeals(meals, today, DAYS_SHOWN).length

  return (
    <div className="px-3 pt-2 pb-8 flex flex-col gap-3">
      <Card className="flex flex-col gap-2">
        <p className="text-[13px] tracking-[-0.13px] text-text-dim">
          {t("plan.summary").replace("{n}", String(plannedCount))}
        </p>
        <Button size="sm" onClick={addWeekToShopping} disabled={plannedCount === 0}>
          <IcNavShopping width={16} height={16} />
          {t("plan.addWeekToShopping")}
        </Button>
      </Card>

      {days.map((d, i) => {
        const key = dateKey(d)
        const dayMeals = meals.filter((m) => m.date === key)
        return (
          <div key={key} className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1 mt-1">
              <span className="text-[11px] tracking-[-0.11px] text-text-dim uppercase">{dayLabel(d, i)}</span>
              <Button size="sm" variant="ghost" onClick={() => openAdd(d)}>{t("plan.add")}</Button>
            </div>
            {dayMeals.length === 0 ? (
              <button
                type="button"
                className="rounded-[6px] border border-dashed border-border px-4 py-3 text-left text-[13px] tracking-[-0.13px] text-text-dim cursor-pointer"
                onClick={() => openAdd(d)}
              >
                {t("plan.empty")}
              </button>
            ) : dayMeals.map((meal) => {
              const recipe = recipes.find((r) => r.id === meal.recipeId)
              if (!recipe) return null
              return (
                <Card key={meal.id} className="flex items-center gap-3">
                  <button type="button" className="min-w-0 flex-1 text-left cursor-pointer" onClick={() => openEdit(meal)}>
                    <span className={`block text-[15px] tracking-[-0.15px] truncate ${meal.done ? "text-text-dim line-through" : "text-text"}`}>
                      {recipe.title}
                    </span>
                    <span className="block text-[11px] tracking-[-0.11px] text-text-dim mt-1">
                      {meal.servings} {t("plan.servings")} · {t("plan.eatAt")} {meal.eatAt} · {t("plan.startBy")} {startBy(meal, recipe)}
                    </span>
                  </button>
                  {meal.done ? (
                    <Button size="sm" variant="ghost" onClick={() => setMealDone(meal.id, false)}>{t("plan.done")}</Button>
                  ) : i === 0 ? (
                    <Button size="sm" variant="highlight" onClick={() => navigate(`/recipe/${recipe.id}`)}>{t("plan.cook")}</Button>
                  ) : null}
                </Card>
              )
            })}
          </div>
        )
      })}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editing ? t("plan.editMeal") : t("plan.addMeal")}>
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-[11px] tracking-[-0.11px] text-text-dim mb-1.5 uppercase">{t("plan.recipe")}</p>
            <Select
              value={recipeId}
              onValueChange={(id) => {
                setRecipeId(id)
                const r = activeRecipes.find((x) => x.id === id)
                if (r && !editing) setServings(r.servings)
              }}
              options={activeRecipes.map((r) => ({ value: r.id, label: r.title }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[11px] tracking-[-0.11px] text-text-dim mb-1.5 uppercase">{t("plan.servings")}</p>
              <Select
                value={String(servings)}
                onValueChange={(v) => setServings(Number(v))}
                options={Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
              />
            </div>
            <div>
              <p className="text-[11px] tracking-[-0.11px] text-text-dim mb-1.5 uppercase">{t("plan.eatAt")}</p>
              <Button size="sm" className="w-full justify-center" onClick={() => setTimeOpen(true)}>{toTime(eatAt)}</Button>
            </div>
          </div>
          <div className="flex gap-3 mt-1.5">
            {editing && (
              <Button variant="danger" className="flex-1" onClick={() => { removeMeal(editing.id); setDialogOpen(false) }}>
                {t("plan.remove")}
              </Button>
            )}
            <Button className="flex-1" disabled={!recipeId} onClick={save}>{t("plan.save")}</Button>
          </div>
        </div>
      </Dialog>

      <TimePicker
        open={timeOpen}
        onClose={() => setTimeOpen(false)}
        title={t("plan.eatAt")}
        value={eatAt}
        onValueChange={setEatAt}
        format="24h"
      />

      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[420px] px-3">
          <Toast message={toast} />
        </div>
      )}
    </div>
  )
}
