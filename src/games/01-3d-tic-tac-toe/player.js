// Presentation info for each player symbol used by logic.js.
// Kept out of logic.js so the game rules stay independent of rendering.
export const PLAYERS = Object.freeze({
  // glowIntensity is tuned per player: warm colors read brighter when emissive,
  // so orange gets a little less to look balanced against blue.
  X: Object.freeze({ name: "Blue", color: "#4da3ff", glowIntensity: 1.0 }), // soft sky blue
  O: Object.freeze({ name: "Orange", color: "#ff9a3c", glowIntensity: 0.85 }), // warm tangerine
});
