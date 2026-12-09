import { Route, Routes } from "react-router";
// Active theme. To switch back to the poster theme, see
// src/themes/weekly-issue/README.md.
import { HomePage } from "./themes/subway/pages/home/HomePage";
import { GamePage } from "./themes/subway/pages/game/GamePage";
import { NotFound } from "./themes/subway/pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games/:slug" element={<GamePage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
