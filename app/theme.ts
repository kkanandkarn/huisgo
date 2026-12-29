"use client";

import { createTheme, type ThemeOptions } from "@mui/material/styles";

const shared: ThemeOptions = {
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "var(--font-body), system-ui, sans-serif",
    h1: {
      fontFamily: "var(--font-heading), sans-serif",
      fontWeight: 700,
      fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
      lineHeight: 1.05,
      letterSpacing: "-0.02em",
      textWrap: "balance",
    },
    h2: {
      fontFamily: "var(--font-heading), sans-serif",
      fontWeight: 700,
      fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)",
      lineHeight: 1.12,
      letterSpacing: "-0.015em",
      textWrap: "balance",
    },
    h3: {
      fontFamily: "var(--font-heading), sans-serif",
      fontWeight: 600,
      fontSize: "1.35rem",
      lineHeight: 1.25,
    },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, minHeight: 44 } },
    },
  },
};

export const lightTheme = createTheme({
  ...shared,
  palette: {
    mode: "light",
    primary: { main: "#ff5a12", dark: "#c23c00", contrastText: "#170700" },
    secondary: { main: "#1f4fd8", dark: "#173ba3", contrastText: "#ffffff" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#141a2b", secondary: "#4d566b" },
  },
});

export const darkTheme = createTheme({
  ...shared,
  palette: {
    mode: "dark",
    primary: { main: "#ff5a12", dark: "#e04800", contrastText: "#170700" },
    secondary: { main: "#8fb0ff", contrastText: "#0a1330" },
    background: { default: "#000000", paper: "#10131c" },
    text: { primary: "#ffffff", secondary: "#bcc3d3" },
  },
});
