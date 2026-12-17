import { useNavigate } from "react-router"
import { Button, Card } from "even-toolkit/web"
import { useRecipeContext } from "../../contexts/RecipeContext"
import { useShoppingContext } from "../../contexts/ShoppingContext"
import { useMealPlan } from "../../contexts/MealPlanContext"
import { useTranslation } from "../../hooks/useTranslation"
import { addDays, mealsOn, tonight } from "../../utils/meal-plan"
import { formatMinutes } from "../../utils/format"

export function TonightCard() {
  const navigate = useNavigate()
  const { t, lang } = useTranslation()
  const { recipes } = useRecipeContext()
  const { items } = useShoppingContext()
  const { meals, setMealDone } = useMealPlan()

  const now = new Date()
  const info = tonight(meals, recipes, items, now)
  const todayMeals = mealsOn(meals, now)
  const tomorrow = mealsOn(meals, addDays(now, 1))
    .map((m) => recipes.find((r) => r.id === m.recipeId)?.title)
    .filter(Boolean)
  const weekday = now.toLocaleDateString(lang, { weekday: "long" })

  return (
    <Card className="flex flex-col gap-3 mb-3">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-[-0.11px] text-text-dim uppercase">{t("tonight.title")}</p>
          <p className="text-[17px] tracking-[-0.17px] text-text capitalize">{weekday}</p>
        </div>
        <Button size="sm" variant="ghost" onClick={() => navigate("/plan")}>{t("tonight.week")}</Button>
      </div>

      {info ? (
        <div className="flex flex-col gap-2">
          <button type="button" className="text-left cursor-pointer" onClick={() => navigate(`/recipe/${info.recipe.id}`)}>
            <p className="text-[20px] tracking-[-0.2px] text-text">{info.recipe.title}</p>
            <p className="text-[13px] tracking-[-0.13px] text-text-dim mt-1">
              {formatMinutes(info.recipe.prepTime + info.recipe.cookTime)} · {info.meal.servings} {t("plan.servings")} · {t("plan.startBy")} {info.startBy}
            </p>
          </button>
          {info.missing.length > 0 && (
            <p className="text-[13px] tracking-[-0.13px] text-text">
              {t("tonight.missing")}: {info.missing.slice(0, 4).map((m) => `${m.name}${m.amount ? ` ${m.amount}${m.unit ? ` ${m.unit}` : ""}` : ""}`).join(", ")}
              {info.missing.length > 4 ? ` +${info.missing.length - 4}` : ""}
            </p>
          )}
          <div className="flex gap-2">
            <Button size="sm" variant="highlight" className="flex-1" onClick={() => navigate(`/recipe/${info.recipe.id}`)}>
              {t("plan.cook")}
            </Button>
            <Button size="sm" className="flex-1" onClick={() => setMealDone(info.meal.id, true)}>
              {t("tonight.markDone")}
            </Button>
          </div>
        </div>
      ) : todayMeals.length > 0 ? (
        <p className="text-[13px] tracking-[-0.13px] text-text-dim">{t("tonight.allDone")}</p>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="text-[13px] tracking-[-0.13px] text-text-dim">{t("tonight.nothing")}</p>
          <Button size="sm" onClick={() => navigate("/plan")}>{t("tonight.planWeek")}</Button>
        </div>
      )}

      {tomorrow.length > 0 && (
        <p className="text-[11px] tracking-[-0.11px] text-text-dim">{t("plan.tomorrow")}: {tomorrow.join(", ")}</p>
      )}
    </Card>
  )
}
