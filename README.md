# RAS Prep

Interactive study app for RPSC RAS Prelims: learn a chapter with diagrams you can play with, take Prelims-style tests, and see results that stay the same on every device.

- **Learn**: chapter by chapter. Each section has notes, memory tricks and interactive diagrams (map of Rajasthan by region, continental drift slider, geosyncline steps, age ladder, cross-sections, the lost Saraswati). Flashcards use boxes, so weak cards come back first.
- **Test**: RPSC-style questions (statements, how-many, assertion-reason, match, order, NOT, odd-one-out, map/direction, applied). Exam mode is timed at the Prelims pace (72 s a question, −⅓ for a wrong answer). Practice mode explains every option after each answer, with a picture.
- **Results**: score trend, accuracy by kind of thinking, weakest topics first, every wrong answer explained, one tap to retry mistakes.

## Run locally

```
npm install
npm run dev
```

`npm test` checks the sync logic and every question in every chapter. `npm run build` makes the static site in `dist/`.

## Put it online (GitHub Pages)

1. Push this folder to a GitHub repository.
2. Repository **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs the tests, builds and publishes. The address is shown in the Actions run.

## Sync results across devices

Results are saved in the browser first (works offline) and synced to a **separate private repository**, so your answers are never in the public app repo.

1. Create a private repository, e.g. `ras-prep-data`, with a README so it is not empty.
2. GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: *Only select repositories* → `ras-prep-data`.
   - Permissions: **Contents → Read and write**. Nothing else.
3. In the app open **Settings** (the sync dot, top right), paste only the token, then **Connect & sync** - the app finds the repository itself. Do this once on each device.

The token is kept only in that browser's storage. Data layout in the private repo:

```
attempts/2026-12.json   every finished test of that month
progress.json           sections learned + flashcard boxes
```

Merging is safe from any number of devices: tests are combined by id, progress keeps the newest change per item, and a write that races with another device is re-read, merged and retried.

## Add a chapter

1. Copy `src/content/raj-geo/ch01-origin/` to `ch02-<name>/` and edit `sections.ts`, `questions.ts` and `index.ts` (give the chapter id `raj-geo/ch02` and question ids a new prefix such as `rg2-q001`).
2. Add it to `chapters` in `src/content/raj-geo/index.ts`.
3. New diagrams go in `src/features/diagrams/`, then register the id in `src/domain/types.ts`, `ids.ts` and `registry.tsx`.
4. `npm test` fails if any question is malformed (missing note for an option, unknown concept or diagram, duplicate id).

A new subject (e.g. Polity) is a new folder under `src/content/` plus one line in `src/content/index.ts`.

Never change or reuse a question id: saved results point to it.

## Project layout

```
src/
  content/            all study material as data (chapters, questions, map data)
  domain/             types and scoring rules (pure, tested)
  sync/               local store, GitHub client, merge + sync engine (tested)
  features/
    learn/            chapter list, chapter page, flashcards
    test/             test setup, runner, question view
    results/          dashboard and attempt review
    diagrams/         interactive SVG diagrams + registry
    settings/         sync settings
tools/build_maps.py   regenerates map paths from GeoJSON
```
