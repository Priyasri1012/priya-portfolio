/**
 * Shared site constants and design token references.
 * Mirrors CSS custom properties in styles/tokens.css for typed TypeScript access.
 */

export const SITE_METADATA = {
  name: "Priya Srinivasan",
  role: "QA Engineer & SDET",
  title: "Priya Srinivasan | QA Engineer & SDET",
  description:
    "Portfolio of Priya Srinivasan, QA Engineer with 5+ years of experience.",
} as const;

export const COLOR_PALETTE = {
  background: "#FBFAF7",
  surface: "#FFFFFF",
  surfaceSubtle: "#F4F1EA",
  textPrimary: "#17233B",
  textSecondary: "#68758B",
  accentPrimary: "#7657E8",
  accentSecondary: "#FF806B",
  accentMint: "#B9F1D8",
} as const;

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;
