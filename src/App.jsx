import { Route, Routes } from "react-router";
import { HomePage } from "./pages/home/HomePage";
import { GamePage } from "./pages/game/GamePage";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games/:slug" element={<GamePage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
