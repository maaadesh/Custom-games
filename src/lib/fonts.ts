import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";

/**
 * Fonts are optimised and self-hosted by Next at build time: no external
 * requests at runtime, and size-adjusted fallback metrics so swapping in the
 * real face does not shift the layout.
 */

export const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-display-src",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
  adjustFontFallback: true,
});

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-src",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
  adjustFontFallback: true,
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-mono-src",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  adjustFontFallback: true,
});

export const fontVariables = `${cinzel.variable} ${inter.variable} ${jetbrains.variable}`;
