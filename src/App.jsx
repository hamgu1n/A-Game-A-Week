import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import { SHOW_DEV_PAGES } from "./config";
// Active theme. To switch back to the poster theme, see
// src/themes/weekly-issue/README.md.
import { HomePage } from "./themes/subway/pages/home/HomePage";
import { GamePage } from "./themes/subway/pages/game/GamePage";
import { NotFound } from "./themes/subway/pages/NotFound";

// Lazy, and only created on dev and preview builds. In production
// SHOW_DEV_PAGES is the constant false, so this is just `null` and the
// import() below is never in the build: the guide doesn't exist on the
// live site, rather than existing and being hidden.
// lazy() needs a default export, hence the .then() picking the named one.
const ComponentGuide = SHOW_DEV_PAGES
  ? lazy(() =>
      import("./themes/subway/pages/guide/ComponentGuide").then((module) => ({
        default: module.ComponentGuide,
      })),
    )
  : null;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games/:slug" element={<GamePage />} />
      {ComponentGuide && (
        <Route
          path="/components"
          element={
            <Suspense fallback={null}>
              <ComponentGuide />
            </Suspense>
          }
        />
      )}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
