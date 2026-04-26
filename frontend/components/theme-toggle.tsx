"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="glass rounded-full border border-slate-200/70 px-4 py-2 text-sm dark:border-slate-700/60">
      <span className="inline-flex items-center gap-2">
        {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        {theme === "light" ? "Dark mode" : "Light mode"}
      </span>
    </button>
  );
}
