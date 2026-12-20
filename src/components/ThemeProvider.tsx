"use client";

import { useLayoutEffect, type ReactNode } from "react";

export const THEME_STORAGE_KEY = "nav-theme";
export type Theme = "light" | "dark";

export function getSavedTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const saved = getSavedTheme();
    applyTheme(saved ?? "dark");
  }, []);

  return <>{children}</>;
}
