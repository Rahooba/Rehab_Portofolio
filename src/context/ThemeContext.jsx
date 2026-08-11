import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

function getInitialScheme() {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("colorScheme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [colorScheme, setColorScheme] = useState(getInitialScheme);

  useEffect(() => {
    const root = document.documentElement;
    if (colorScheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem("colorScheme", colorScheme);
  }, [colorScheme]);

  const value = {
    colorScheme,
    setColorScheme,
    toggleColorScheme: () => setColorScheme((c) => (c === "dark" ? "light" : "dark")),
    isDark: colorScheme === "dark",
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
