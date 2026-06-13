import React, { createContext, useContext, useState } from "react";

export const lightTheme = {
  bg: "#f0f4ff",
  card: "rgba(255,255,255,0.75)",
  cardBorder: "rgba(255,255,255,0.9)",
  surface: "rgba(255,255,255,0.6)",
  primary: "#6366f1",
  primaryDark: "#4f46e5",
  text: "#1e293b",
  textSecondary: "#64748b",
  textMuted: "#94a3b8",
  accent: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  tabBar: "rgba(255,255,255,0.85)",
  tabBorder: "rgba(99,102,241,0.15)",
  input: "rgba(255,255,255,0.8)",
  inputBorder: "rgba(99,102,241,0.2)",
  shadow: "#6366f1",
  headerBg: "rgba(240,244,255,0.9)",
  gradientStart: "#667eea",
  gradientEnd: "#764ba2",
  isDark: false,
};

export const darkTheme = {
  bg: "#0a0f1e",
  card: "rgba(255,255,255,0.05)",
  cardBorder: "rgba(255,255,255,0.1)",
  surface: "rgba(255,255,255,0.04)",
  primary: "#818cf8",
  primaryDark: "#6366f1",
  text: "#f1f5f9",
  textSecondary: "#94a3b8",
  textMuted: "#475569",
  accent: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  tabBar: "rgba(15,23,42,0.9)",
  tabBorder: "rgba(255,255,255,0.08)",
  input: "rgba(255,255,255,0.07)",
  inputBorder: "rgba(255,255,255,0.12)",
  shadow: "#000",
  headerBg: "rgba(10,15,30,0.95)",
  gradientStart: "#667eea",
  gradientEnd: "#764ba2",
  isDark: true,
};

export type Theme = typeof lightTheme;

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;
  const toggleTheme = () => setIsDark((p) => !p);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
