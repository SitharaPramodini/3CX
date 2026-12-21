import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

const ThreeCX = React.lazy(() => import("./Pages/ThreeCX"));

/** Shown while a lazily-loaded page chunk is still in flight. */
function PageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid min-h-screen place-items-center bg-gray-900"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-gray-700 border-t-[#ff6000]" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* The 3CX page is the only page in this build, so it also serves "/". */}
      <Route path="/" element={<ThreeCX />} />
      <Route path="/3cx" element={<ThreeCX />} />
      <Route path="/3CX" element={<ThreeCX />} />
      {/* Catch-all: keeps not-yet-built links (/contact, /stories) off a blank screen. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* #app-content is the scope for accessibility filters (grayscale,
          invert, etc). The AccessibilityWidget is mounted OUTSIDE this
          div so the filters never affect the widget UI itself. */}
      <div id="app-content">
        <Suspense fallback={<PageFallback />}>
          <AppRoutes />
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
