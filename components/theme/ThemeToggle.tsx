"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/cn";

export interface ThemeToggleProps {
  /** Compact icon-only pill (desktop/header bar) or labeled row (mobile drawer). */
  variant?: "icon" | "labeled";
  tabIndex?: number;
  className?: string;
}

/**
 * Accessible Light / Dark theme toggle button using CSS-synchronized Sun/Moon icons
 * to avoid SSR hydration mismatches or initial icon flash.
 */
export function ThemeToggle({
  variant = "icon",
  tabIndex,
  className,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  if (variant === "labeled") {
    return (
      <button
        type="button"
        tabIndex={tabIndex}
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className={cn(
          "inline-flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-border-default bg-surface px-4 py-2.5 text-sm font-medium text-navy transition-all duration-200 hover:border-violet/45 hover:bg-violet-soft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
          className,
        )}
      >
        <span className="flex items-center gap-2.5">
          <span className="theme-icon-sun items-center justify-center text-violet">
            <Sun className="size-4" aria-hidden="true" />
          </span>
          <span className="theme-icon-moon items-center justify-center text-violet">
            <Moon className="size-4" aria-hidden="true" />
          </span>
          <span>Theme</span>
        </span>
        <span className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 text-xs font-semibold text-slate-muted">
          <span className="theme-icon-sun">Dark</span>
          <span className="theme-icon-moon">Light</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "group relative inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border-default bg-surface text-navy shadow-xs transition-all duration-200 hover:border-violet/45 hover:bg-violet-soft/55 hover:text-violet-ink active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
        className,
      )}
    >
      <span className="theme-icon-sun items-center justify-center transition-transform duration-300 group-hover:rotate-12">
        <Sun className="size-[1.125rem]" aria-hidden="true" />
      </span>
      <span className="theme-icon-moon items-center justify-center transition-transform duration-300 group-hover:-rotate-12">
        <Moon className="size-[1.125rem]" aria-hidden="true" />
      </span>
    </button>
  );
}
