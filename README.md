# A Game a Week

[![CI](https://github.com/hamgu1n/A-Game-A-Week/actions/workflows/ci.yml/badge.svg)](https://github.com/hamgu1n/A-Game-A-Week/actions/workflows/ci.yml)

One small browser game, released every week, at **[hamguin.click](https://hamguin.click)**.

![Homepage and the 3D Tic-Tac-Toe game page](docs/screenshot.png)

## Why

Shipping something small every week is practice at finishing things: scoping
a game down to a week, testing the rules, and making it pleasant to play.
Each game gets a short retro (`RETRO.md`) once it's out.

## The games

| Week | Game | Status |
| ---: | --- | --- |
| 1 | 3D Tic-Tac-Toe: four in a row on a 4×4×4 cube | Released |
| 2–10 | Fibonacci 2048, Two-Snake Snake, Ultimate Tic-Tac-Toe, Rotating Connect Four, Absurdle, Liar's Minesweeper, Gravity-Flip Tetris, Gravity Sokoban, Quantum Tic-Tac-Toe | Upcoming |

The schedule lives in [`src/data/games.js`](src/data/games.js).

## Running it

You need Node 20.19+ or 22.12+ (CI uses Node 26).

```sh
npm install
npm run dev        # dev server at http://localhost:5173
npx vitest run     # tests, once
npm run lint
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## How it's built

- **React 19 + Vite**, plain JavaScript.
- **react-three-fiber / drei** for the 3D board.
- **react-router**: `/`, `/games/:slug`, and a 404. Each game page is
  lazy-loaded, so three.js is only downloaded by people who open a 3D game.
- **CSS Modules + design tokens.** The colors, spacing and type are CSS custom
  properties in `src/themes/subway/styles/tokens.css`. The light, dark and
  high-contrast themes are switched by `data-theme` / `data-contrast` on
  `<html>`.
- **Vitest** for the game rules, the session reducer and the schedule helpers.
- **Vercel** for hosting. `vercel.json` sends every path to `index.html`, so
  the router handles the URL.

```
src/
  data/          games list and release-schedule helpers (+ tests)
  games/         one folder per game: rules, reducer, views, retro
  themes/subway/ current site theme: tokens, components, pages
  themes/weekly-issue/  previous theme, kept so it can be swapped back
```

### Adding a game

1. Create `src/games/NN-name/` with a page component that receives `{ game }`.
2. In `src/data/games.js`, set that week's entry to `status: "released"` and
   point `Page` at the component with `lazy(() => import(...))`.

Weeks that aren't released yet automatically get a "coming soon" page.

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs lint, tests and a
production build on every push and pull request.
