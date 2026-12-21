import { useEffect } from "react";
import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ErrorBoundary } from "./features/ErrorBoundary";
import { SyncBadge } from "./features/settings/SyncBadge";
import Settings from "./features/settings/Settings";
import LearnHome from "./features/learn/LearnHome";
import ChapterPage from "./features/learn/ChapterPage";
import TestHome from "./features/test/TestHome";
import TestRunner from "./features/test/TestRunner";
import ResultsHome from "./features/results/ResultsHome";
import AttemptReview from "./features/results/AttemptReview";

/** New page = start at the top (hash routing keeps the old scroll otherwise). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <header className="topbar">
        <NavLink to="/learn" className="brand">
          <span className="brand-mark">R</span>
          RAS Prep
        </NavLink>
        <nav className="tabs" aria-label="Sections">
          <NavLink to="/learn" className={({ isActive }) => `tab${isActive ? " active" : ""}`}>
            Learn
          </NavLink>
          <NavLink to="/test" className={({ isActive }) => `tab${isActive ? " active" : ""}`}>
            Test
          </NavLink>
          <NavLink to="/results" className={({ isActive }) => `tab${isActive ? " active" : ""}`}>
            Results
          </NavLink>
        </nav>
        <div className="topbar-right">
          <SyncBadge />
        </div>
      </header>
      <main className="page">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Navigate to="/learn" replace />} />
            <Route path="/learn" element={<LearnHome />} />
            <Route path="/learn/:chapter" element={<ChapterPage />} />
            <Route path="/test" element={<TestHome />} />
            <Route path="/test/run" element={<TestRunner />} />
            <Route path="/results" element={<ResultsHome />} />
            <Route path="/results/:attemptId" element={<AttemptReview />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/learn" replace />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
}
