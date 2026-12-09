# Weekly Issue theme (archived)

The previous look of hamguin.click: chunky rounded poster tiles, a giant week
number, and one of five three-colour palettes per game. Kept here unchanged so
it can be swapped back in.

It isn't imported anywhere, so it isn't in the build, but its files still go
through lint and its tests (`data/palettes.test.js`) still run.

## Swapping back

1. `src/index.css`: import `./themes/weekly-issue/theme.css` instead of the
   subway theme.
2. `src/App.jsx`: import `HomePage`, `GamePage` and `NotFound` from
   `./themes/weekly-issue/pages/...`.
3. `src/data/games.js`: point week 1's `Page` at
   `../themes/weekly-issue/games/TicTacToePage` (a copy of the game page wired
   to this theme's components).

Games can set an optional `palette` field in `games.js` to override the
weekly palette rotation; only this theme reads it.

Expect small fixes if the shared code (`games.js`, the game itself) has
changed since this theme was archived.
