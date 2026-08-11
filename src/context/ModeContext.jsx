import React, { createContext, useContext, useState, useMemo } from "react";
import { useTheme } from "./ThemeContext";

const ModeContext = createContext(null);

const ACCENTS = {
  dev: { accent: "#2158D6", accentSoft: "#E7EDFC", accentSoftDark: "rgba(58,120,245,0.16)" },
  mentor: { accent: "#C97A1F", accentSoft: "#FBEFDE", accentSoftDark: "rgba(224,148,63,0.16)" },
};

export function ModeProvider({ children }) {
  const [mode, setMode] = useState("dev");
  const { isDark } = useTheme();

  const value = useMemo(() => {
    const a = ACCENTS[mode];
    return {
      mode,
      setMode,
      toggleMode: () => setMode((m) => (m === "dev" ? "mentor" : "dev")),
      theme: {
        accent: a.accent,
        accentSoft: isDark ? a.accentSoftDark : a.accentSoft,
      },
      isDev: mode === "dev",
      isMentor: mode === "mentor",
    };
  }, [mode, isDark]);

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within a ModeProvider");
  return ctx;
}
