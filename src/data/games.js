// Every game, released or planned. Adding a game = adding one entry.
//   week         issue number (1, 2, 3...)
//   title        shown on cards and the game page
//   slug         URL part: /games/<slug>
//   blurb        one sentence for cards
//   status       "released" (playable) or "upcoming". Set by hand rather
//                than worked out from the date, so a late game can stay
//                "upcoming" after its planned date.
//   releaseDate  planned release, "YYYY-MM-DD"
//   Page         released games only: the game's page component, gets { game }
//   palette      optional, only read by the archived weekly-issue theme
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
    status: "released",
    releaseDate: "2026-12-07",
    Page: lazy(() => import("../games/01-3d-tic-tac-toe/TicTacToePage")),
  },
  {
    week: 2,
    title: "Fibonacci 2048",
    slug: "fibonacci-2048",
    blurb: "Tiles merge only if they're neighbouring Fibonacci numbers: 2+3, 3+5…",
    status: "upcoming",
    releaseDate: "2026-12-14",
  },
  {
    week: 3,
    title: "Two-Snake Snake",
    slug: "two-snake-snake",
    blurb: "One set of controls steers two mirrored snakes.",
    status: "upcoming",
    releaseDate: "2026-12-21",
  },
  {
    week: 4,
    title: "Ultimate Tic-Tac-Toe",
    slug: "ultimate-tic-tac-toe",
    blurb: "Nine mini-boards. Your square sends your opponent to that board.",
    status: "upcoming",
    releaseDate: "2026-12-28",
  },
  {
    week: 5,
    title: "Rotating Connect Four",
    slug: "rotating-connect-four",
    blurb: "Spend a turn rotating the board 90° and watch every piece fall.",
    status: "upcoming",
    releaseDate: "2027-01-04",
  },
  {
    week: 6,
    title: "Absurdle",
    slug: "absurdle",
    blurb: "Adversarial Wordle: the game dodges your guesses for as long as it can.",
    status: "upcoming",
    releaseDate: "2027-01-11",
  },
  {
    week: 7,
    title: "Liar's Minesweeper",
    slug: "liars-minesweeper",
    blurb: "One number in every 3×3 region is off by one.",
    status: "upcoming",
    releaseDate: "2027-01-18",
  },
  {
    week: 8,
    title: "Gravity-Flip Tetris",
    slug: "gravity-flip-tetris",
    blurb: "“Down” changes direction every 10 lines.",
    status: "upcoming",
    releaseDate: "2027-01-25",
  },
  {
    week: 9,
    title: "Gravity Sokoban",
    slug: "gravity-sokoban",
    blurb: "Every move tilts the level and everything slides.",
    status: "upcoming",
    releaseDate: "2027-02-01",
  },
  {
    week: 10,
    title: "Quantum Tic-Tac-Toe",
    slug: "quantum-tic-tac-toe",
    blurb: "Each move marks two squares at once until a cycle collapses them.",
    status: "upcoming",
    releaseDate: "2027-02-08",
  },
];

export function getGameBySlug(slug) {
  return GAMES.find((game) => game.slug === slug);
}
