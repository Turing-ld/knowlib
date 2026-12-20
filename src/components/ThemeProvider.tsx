"use client";

import { useLayoutEffect, type ReactNode } from "react";

export const THEME_STORAGE_KEY = "nav-theme";
export type Theme = "light" | "dark";

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      applyTheme("dark");
    }
  }, []);

  return <>{children}</>;
}
