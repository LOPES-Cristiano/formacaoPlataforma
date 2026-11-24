"use client";

import React, { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider, Toaster, useTheme } from "lopes-ui";
import { PlatformProvider } from "@/context/PlatformContext";

function ColorSchemeMetaSync() {
  const { mode } = useTheme();

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", mode === "system" ? "light dark" : mode);
    }
  }, [mode]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ColorSchemeMetaSync />
        <PlatformProvider>
          {children}
          <Toaster position="top-center" mobilePosition="top-center" maxToasts={4} />
        </PlatformProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
