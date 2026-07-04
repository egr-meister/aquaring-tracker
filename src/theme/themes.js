import { DefaultTheme, DarkTheme } from "@react-navigation/native";

// Central theme objects. Every color has a safe, readable value.
// Never build a navigation theme from scratch: we extend DefaultTheme / DarkTheme
// and always keep a valid `fonts` object so `theme.fonts.regular` is never undefined.

export const lightTheme = {
  mode: "light",
  colors: {
    background: "#FFFFFF",
    surface: "#F1F5F9",
    card: "#FFFFFF",
    panel: "#EFF6FF",
    text: "#0F172A",
    muted: "#64748B",
    accent: "#0EA5E9",
    ring: "#14B8A6",
    ringTrack: "#E2E8F0",
    chip: "#E0F2FE",
    chipText: "#0369A1",
    border: "#E2E8F0",
    success: "#10B981",
    danger: "#EF4444",
    reminderBg: "#ECFEFF",
    reminderBorder: "#A5F3FC",
    reminderText: "#0E7490",
  },
};

export const darkTheme = {
  mode: "dark",
  colors: {
    background: "#0B1220",
    surface: "#111C2E",
    card: "#152238",
    panel: "#152238",
    text: "#E2E8F0",
    muted: "#94A3B8",
    accent: "#38BDF8",
    ring: "#2DD4BF",
    ringTrack: "#1E293B",
    chip: "#134E4A",
    chipText: "#99F6E4",
    border: "#1E293B",
    success: "#34D399",
    danger: "#F87171",
    reminderBg: "#0E2A2E",
    reminderBorder: "#155E63",
    reminderText: "#5EEAD4",
  },
};

export const aquaTheme = {
  mode: "aqua",
  colors: {
    background: "#E6FBFA",
    surface: "#D2F5F2",
    card: "#FFFFFF",
    panel: "#F0FDFC",
    text: "#0F766E",
    muted: "#3F8F88",
    accent: "#2563EB",
    ring: "#0891B2",
    ringTrack: "#BAE6E1",
    chip: "#CFF7F2",
    chipText: "#0E7490",
    border: "#B8E8E2",
    success: "#0D9488",
    danger: "#DC2626",
    reminderBg: "#FFFFFF",
    reminderBorder: "#9DE3DB",
    reminderText: "#0F766E",
  },
};

export const THEMES = {
  light: lightTheme,
  dark: darkTheme,
  aqua: aquaTheme,
};

export function getTheme(themeMode) {
  const mode = themeMode ?? "aqua";
  return THEMES[mode] ?? aquaTheme;
}

// React Navigation v7 requires a `fonts` object on the theme. We reuse the
// defaults from the base themes to guarantee `theme.fonts.regular` exists.
const baseFonts = DefaultTheme.fonts;

export function buildNavigationTheme(theme) {
  const colors = theme?.colors ?? lightTheme.colors;
  const isDark = theme?.mode === "dark";
  const base = isDark ? DarkTheme : DefaultTheme;

  return {
    ...base,
    dark: isDark,
    colors: {
      ...base.colors,
      primary: colors?.accent ?? "#0EA5E9",
      background: colors?.background ?? "#FFFFFF",
      card: colors?.card ?? "#FFFFFF",
      text: colors?.text ?? "#0F172A",
      border: colors?.border ?? "#E2E8F0",
      notification: colors?.accent ?? "#0EA5E9",
    },
    fonts: base.fonts ?? baseFonts,
  };
}
