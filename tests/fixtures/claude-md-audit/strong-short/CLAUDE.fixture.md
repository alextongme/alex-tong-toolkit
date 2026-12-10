# Larder

Meal-planning API and web app. This file holds only what the code cannot tell you.

## Names

- **Pantry** = the Postgres database of household inventory. Not the screen in the app that is also called "Pantry".
- **Sous** = the background worker that expires items and sends the weekly shopping list.
- **Pass** = the public API gateway, named after a kitchen pass. "Put it on the pass" means expose it publicly.

## Defaults that differ from what you would assume

- The default branch is `trunk`, not `main`. Open pull requests against `trunk`.
- The package manager is pnpm. An npm install rewrites the lockfile and CI rejects the change.
- Quantities are stored in integer grams, never floats or cups. Convert at the edge, because float rounding once made a recipe ask for 0.999 eggs.
- Timestamps are epoch seconds, not milliseconds.

## Gotchas

- Sous dedupes jobs by a hash of `householdId + ISO week`. Changing the week calculation mid-week re-sends every shopping list. In March 2026 that mailed 4,100 households twice.
- `GET /pass/v1/items` caches for 10 minutes by exact query string. The same parameters in a different order are a cache miss, so sort them before calling it or the rate limit trips within a minute.

## Guardrails

- Three attempts at a failing test, then stop and show the failure. Retry loops have burned twenty minutes at a time here.
- Never run a migration against Pantry without asking first. There is no staging copy, so a bad migration is a production outage.

## When two approaches both work

Prefer, in order: data safety, then readability, then speed. Most bugs here have been data bugs, so a slower safe write beats a fast clever one.
