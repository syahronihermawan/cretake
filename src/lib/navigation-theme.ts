import { DarkTheme, DefaultTheme, Theme } from "@react-navigation/native";

export const ACCENT = "#65A30D"; // lime-600, readable on white
export const ACCENT_DARK = "#A3E635"; // lime-400, neon pop on black

export const lightNavigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: ACCENT,
    background: "#FFFFFF",
    card: "#FFFFFF",
  },
};

export const darkNavigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: ACCENT_DARK,
    background: "#000000",
    card: "#000000",
    border: "#1A1A1A",
  },
};
