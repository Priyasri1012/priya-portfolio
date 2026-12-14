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
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceSubtle: "#F1F5F9",
  textPrimary: "#111827",
  textSecondary: "#64748B",
  accentPrimary: "#8B5CF6",
  accentIndigo: "#312E81",
  accentSecondary: "#FB7185",
  accentMint: "#2DD4BF",
  accentAmber: "#FBBF24",
} as const;

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;
