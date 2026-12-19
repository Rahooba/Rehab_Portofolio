import React, { createContext, useContext, useState, useMemo, useCallback } from "react";
import { useTheme } from "./ThemeContext";

const ModeContext = createContext(null);

// Apple system colors (light / dark variants)
const ACCENTS = {
  dev: {
    light: { accent: "#0071E3", soft: "rgba(0,113,227,0.10)", gradient: ["#0071E3", "#AF52DE"] },
    dark: { accent: "#0A84FF", soft: "rgba(10,132,255,0.18)", gradient: ["#2997FF", "#BF5AF2"] },
  },
  mentor: {
    light: { accent: "#E86A00", soft: "rgba(232,106,0,0.11)", gradient: ["#E86A00", "#FF2D55"] },
    dark: { accent: "#F57A0A", soft: "rgba(255,159,10,0.18)", gradient: ["#FF9F0A", "#FF375F"] },
  },
};

export function ModeProvider({ children }) {
  const [mode, setMode] = useState("dev");
  const { isDark } = useTheme();

  const accentFor = useCallback(
    (m) => {
      const a = ACCENTS[m][isDark ? "dark" : "light"];
      return { accent: a.accent, accentSoft: a.soft, gradient: a.gradient };
    },
    [isDark]
  );

  const value = useMemo(() => {
    return {
      mode,
      setMode,
      toggleMode: () => setMode((m) => (m === "dev" ? "mentor" : "dev")),
      theme: accentFor(mode),
      accentFor,
      isDev: mode === "dev",
      isMentor: mode === "mentor",
    };
  }, [mode, accentFor]);

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within a ModeProvider");
  return ctx;
}
