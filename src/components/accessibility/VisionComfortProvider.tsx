"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type TextScale = 100 | 115 | 130;
export type SiteTheme = "alabaster" | "obsidian" | "midnight" | "emerald";

interface VisionComfortState {
  theme: SiteTheme;
  textScale: TextScale;
  highContrast: boolean;
  reducedMotion: boolean;
  setTheme: (theme: SiteTheme) => void;
  setTextScale: (scale: TextScale) => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
  resetPreferences: () => void;
}

const STORAGE_KEY = "aurea_vision_comfort_v2";

const VisionComfortContext = createContext<VisionComfortState | undefined>(
  undefined
);

export function VisionComfortProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<SiteTheme>("midnight");
  const [textScale, setTextScaleState] = useState<TextScale>(100);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (["alabaster", "obsidian", "midnight", "emerald"].includes(parsed.theme)) {
          setThemeState(parsed.theme);
        }
        if ([100, 115, 130].includes(parsed.textScale)) {
          setTextScaleState(parsed.textScale);
        }
        if (typeof parsed.highContrast === "boolean") {
          setHighContrast(parsed.highContrast);
        }
        if (typeof parsed.reducedMotion === "boolean") {
          setReducedMotion(parsed.reducedMotion);
        }
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setReducedMotion(true);
      }
    } catch {
      // Ignore storage errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-text-scale", String(textScale));
    root.setAttribute("data-contrast", highContrast ? "high" : "standard");
    root.setAttribute("data-reduced-motion", reducedMotion ? "true" : "false");

    if (mounted) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ theme, textScale, highContrast, reducedMotion })
        );
      } catch {
        // Ignore storage errors
      }
    }
  }, [theme, textScale, highContrast, reducedMotion, mounted]);

  const setTheme = (t: SiteTheme) => {
    setHighContrast(false);
    setThemeState(t);
  };
  const setTextScale = (scale: TextScale) => setTextScaleState(scale);
  const toggleHighContrast = () => setHighContrast((prev) => !prev);
  const toggleReducedMotion = () => setReducedMotion((prev) => !prev);
  const resetPreferences = () => {
    setThemeState("alabaster");
    setTextScaleState(100);
    setHighContrast(false);
    setReducedMotion(false);
  };

  return (
    <VisionComfortContext.Provider
      value={{
        theme,
        textScale,
        highContrast,
        reducedMotion,
        setTheme,
        setTextScale,
        toggleHighContrast,
        toggleReducedMotion,
        resetPreferences,
      }}
    >
      {children}
    </VisionComfortContext.Provider>
  );
}

export function useVisionComfort() {
  const ctx = useContext(VisionComfortContext);
  if (!ctx) {
    throw new Error(
      "useVisionComfort must be used within a VisionComfortProvider"
    );
  }
  return ctx;
}
