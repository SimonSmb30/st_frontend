"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Local light/dark toggle for this reference page only. The rest of the app
 * has no ThemeProvider wired up (next-themes is installed but unused), so
 * this simply flips the `dark` class on the page's own root wrapper.
 */
export function ThemeToggle({
  onToggle,
}: {
  onToggle: (isDark: boolean) => void;
}) {
  const [isDark, setIsDark] = useState(false);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        const next = !isDark;
        setIsDark(next);
        onToggle(next);
      }}
    >
      {isDark ? <Sun /> : <Moon />}
      {isDark ? "Light Mode" : "Dark Mode"}
    </Button>
  );
}
