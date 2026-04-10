"use client";

import { useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark";

function getSystemTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  return getSystemTheme();
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const label = useMemo(
    () => (theme === "dark" ? "Dark" : "Light"),
    [theme],
  );

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const hasStoredPreference = stored === "dark" || stored === "light";

    const initial = getInitialTheme();
    setTheme(initial);
    applyTheme(initial);

    if (hasStoredPreference) return;

    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;

    const onChange = () => {
      const next = getSystemTheme();
      setTheme(next);
      applyTheme(next);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    window.localStorage.setItem("theme", next);
    applyTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm text-zinc-800 shadow-sm backdrop-blur transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <span className="text-xs font-medium">{label}</span>
      <span
        aria-hidden="true"
        className="relative h-5 w-9 rounded-full bg-zinc-200 p-0.5 transition dark:bg-zinc-700"
      >
        <span className="block h-4 w-4 rounded-full bg-white shadow transition translate-x-0 dark:translate-x-4" />
      </span>
    </button>
  );
}

