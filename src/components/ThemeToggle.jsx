"use client";

import { useState } from "react";

const STORAGE_KEY = "adil-ali-theme";

/**
 * Dark/light theme toggle.
 *
 * Default is dark. The choice is persisted in localStorage and applied
 * before first paint by the inline script in layout.js (per the Next.js
 * "Preventing Flash Before Hydration" guide), so the server-rendered
 * dark UI never flashes the wrong theme.
 *
 * The initial state is read lazily from document.documentElement (the
 * class the inline script already set), so no effect / setState-in-effect
 * is needed. suppressHydrationWarning on the button covers the one case
 * where server and client differ: a stored "light" choice, where the
 * server rendered the dark icon and the client renders the light one.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    typeof document === "undefined" ||
    !document.documentElement.classList.contains("light")
      ? "dark"
      : "light"
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private browsing / storage unavailable — theme still applies for this visit.
    }
    document.documentElement.classList.toggle("light", next === "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      suppressHydrationWarning
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      aria-pressed={theme === "light"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
      className="btn-anim inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-200 hover:border-gold"
    >
      {/* Sun = currently dark, tap to go light. Moon = currently light. */}
      {theme === "light" ? (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      ) : (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
