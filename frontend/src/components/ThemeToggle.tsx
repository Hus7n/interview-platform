"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();

  // Avoid hydration mismatch; render a stable placeholder until mounted.
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className={`btn-icon ${className}`}
      >
        <span className="h-4 w-4" />
      </button>
    );
  }

  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`btn-icon relative overflow-hidden ${className}`}
    >
      <Sun
        className={`h-4 w-4 transition-all duration-300 ${isDark ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-75 opacity-0"} absolute`}
      />
      <Moon
        className={`h-4 w-4 transition-all duration-300 ${isDark ? "-translate-y-4 scale-75 opacity-0" : "translate-y-0 scale-100 opacity-100"} absolute`}
      />
    </button>
  );
}
