"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full border border-border bg-card text-foreground shadow-lg flex items-center justify-center hover:border-primary transition-colors text-base"
    >
      {isDark ? "☀︎" : "☽"}
    </button>
  );
}
