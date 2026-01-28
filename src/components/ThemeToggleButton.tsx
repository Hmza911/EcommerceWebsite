"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(typeof window !== "undefined");

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-12 h-6 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 transition-colors duration-300"
    >
      <span
        className={`absolute left-1 w-4 h-4 rounded-full flex items-center justify-center transform transition-transform duration-300 ${
          isDark ? "translate-x-6 bg-gray-200" : "translate-x-0 bg-yellow-400"
        }`}
      >
        {isDark ? <Moon size={12} /> : <Sun size={12} />}
      </span>
    </button>
  );
}
