# Changelog

## 1.1.0 — Week Plan & Tonight

Released: unreleased

### Added

- **Week Plan**: plan recipes for the next 7 days with servings and an "eat at" time; edit or remove any planned meal
- **Shopping from the plan**: one tap adds every planned meal of the week to the shopping list, with scaled quantities
- **Tonight card**: the library home shows tonight's meal, when to start cooking ("start by 19:10"), ingredients still to buy, and tomorrow's meal
- **Add to week plan** button on every recipe
- **Glass: Tonight home**: the G2 home opens on tonight's plan, today's meals and the shopping list progress before the recipe list
- **Glass: home contextual menu**: "Cooked tonight" (marks the planned meal done) and "Shopping list"
- **Glass: text brightness on the Tonight home** (SDK 0.0.14+): the "TONIGHT" title and separator dimmed, tonight's meal and what to buy at full brightness; older Even apps show everything at full brightness
- **Glass: long press while cooking** starts or pauses the step timer, or goes to the next step when the step has no timer (same actions as the contextual menu); a long press right after a tap is the menu gesture and is ignored
- **Dashboard card** (Even App 2.5+): tonight's meal, start time and items still to buy on the Even Dashboard; reads only local plugin storage, nothing is uploaded; the app also prepares the next 6 days, so the card switches to the new day after midnight without opening the app
- Finishing a planned recipe marks the meal as cooked automatically

### Changed

- built on even-toolkit 1.8.0 and Even Hub SDK 0.0.16
- version bumped to 1.1.0

### Notes

- the plan is stored locally (bridge storage), entries older than 28 days are pruned
- the same recipe planned twice in one week shares one shopping scale

---

## 1.0.0 — Cucina Italiana & Market Mode

Released: 2026-06-16

### Added

- **Recipe Collections**: group recipes into themed collections; ships with a built-in "Cucina Italiana" collection (Pizza Margherita, Ragu alla Napoletana, Spaghetti alle Vongole, Tiramisu + Cacio e Pepe)
- **Servings Scaler**: adjust servings on any recipe and watch all ingredient quantities recalculate live
- **Smart Shopping List (Market Mode)**: add ingredients from any recipe (with scaled quantities) to a hands-free shopping list, navigable on both web and G2 glasses with tap-to-check-off
- **Glass: Shopping screen**: scroll through your shopping list on the G2, tap to check/uncheck items
- **Collection filter**: filter the recipe library by collection on the home screen
- Shopping List added to the side drawer navigation

### Changed

- version bumped to 1.0.0

### Notes

- existing recipe data, imports, and local storage remain fully compatible
- shopping list data persists in localStorage / bridge storage

---

## 0.1.7

Released: 2026-04-03

No breaking changes.

### Changed

- aligned the app with `even-toolkit` 1.6.3 for shared bridge-only storage behavior
- recipe and settings mutations now persist immediately instead of waiting for a later effect flush

### Notes

- recipe libraries, imports, and cooking state remain compatible with previous 0.1.x releases

## 0.1.6

Released: 2026-04-02

No breaking changes.

### Changed

- aligned the app with `even-toolkit` 1.6.2 for the current shared web header/layout fixes
- GitHub releases are now part of the maintained release flow alongside the local changelog

### Notes

- recipe data, imports, and local storage remain compatible with previous 0.1.x releases


## 0.1.5

Released: 2026-04-02

No breaking changes.

### Added

- broad multi-language coverage across recipe library, cooking flow, completion screens, recipe forms, and settings
- clearer grouped recipe editing sections for recipe details, appearance, ingredients, and steps

### Changed

- settings is reorganized around language, AI provider, API keys, and data management
- recipe cards, library copy, detail actions, and AI import flows now use the shared translated copy surface

### Notes

- existing local recipes and imported JSON collections remain compatible with this release
