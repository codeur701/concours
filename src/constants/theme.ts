/**
 * Identité visuelle de Prépa Concours.CI
 */

import "@/global.css";
import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#172B4D",
    background: "#F5F7FB",
    backgroundElement: "#FFFFFF",
    backgroundSelected: "#E8EEF8",
    textSecondary: "#68778D",
    primary: "#174A8B",
    primaryDark: "#123B73",
    accent: "#F2B544",
    success: "#168568",
    border: "#E5EAF2",
  },
  dark: {
    text: "#FFFFFF",
    background: "#101827",
    backgroundElement: "#1B2738",
    backgroundSelected: "#26364D",
    textSecondary: "#B0BDCE",
    primary: "#6EA5EA",
    primaryDark: "#174A8B",
    accent: "#F2B544",
    success: "#39B995",
    border: "#344258",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;

export const MaxContentWidth = 800;
