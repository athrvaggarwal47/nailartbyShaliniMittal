"use client";

import { useTheme } from "@/components/providers/theme-provider";
import { MoonStar, SunMedium } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme, mounted } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        if (!mounted) {
          return;
        }

        setTheme(isDark ? "light" : "dark");
      }}
      disabled={!mounted}
      className="soft-border glass-panel flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-[1.03]"
      aria-label="Toggle theme"
    >
      {mounted ? (
        isDark ? <SunMedium size={18} /> : <MoonStar size={18} />
      ) : (
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
