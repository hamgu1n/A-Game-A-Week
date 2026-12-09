// Every released game. Adding a game = adding one entry.
//   week    issue number (1, 2, 3...)
//   title   shown on cards and the game page
//   slug    URL part: /games/<slug>
//   blurb   one or two sentences for the homepage card
//   palette optional; overrides the weekly rotation (see palettes.js)
//   Page    the game's page component, receives { game }
//
// Page uses lazy(() => import(...)): the game's code (three.js and all) is
// split into its own file and only downloaded when someone opens that game.
// The homepage imports this file, so a normal import here would make every
// visitor download every game.
import { lazy } from "react";

export const GAMES = [
  {
    week: 1,
    title: "3D Tic-Tac-Toe",
    slug: "3d-tic-tac-toe",
    blurb: "Four in a row on a 4×4×4 cube. Spin it and think in three dimensions.",
    Page: lazy(() => import("../games/01-3d-tic-tac-toe/TicTacToePage")),
  },
];

export function gamesNewestFirst() {
  // Copy first: sort() reorders the array in place, and GAMES is shared.
  return [...GAMES].sort((a, b) => b.week - a.week);
}

export function getGameBySlug(slug) {
  return GAMES.find((game) => game.slug === slug);
}
