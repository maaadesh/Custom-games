import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Preloader from "@/components/chrome/Preloader";
import ScrollProgress from "@/components/fx/ScrollProgress";
import CursorGlow from "@/components/fx/CursorGlow";
import JsonLd from "@/components/chrome/JsonLd";
import PageTransition from "@/components/chrome/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} — Cinematic Minecraft SMP | ${site.universe}`,
    template: `%s — ${site.brand}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: "MIKERO", url: site.youtube.url }],
  creator: "MIKERO",
  publisher: site.brand,
  category: "games",
  // Brand terms first, then the generic ones people actually search. Kept
  // short on purpose — a long list reads as stuffing and is ignored anyway.
  keywords: [
    "MIKERO SMP",
    "MIKERO Minecraft",
    "MIKERO server",
    "MIKERO SMP server",
    "Minecraft SMP",
    "scripted Minecraft SMP",
    "Minecraft kingdom server",
    "cinematic Minecraft series",
    "Chronos Realm",
    "Minecraft Java SMP",
    "Minecraft roleplay SMP",
    "Minecraft PvP SMP",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} — Cinematic Minecraft SMP`,
    description: site.description,
    url: site.url,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — Cinematic Minecraft SMP`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  appleWebApp: {
    capable: true,
    title: site.brand,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`scroll-smooth ${fontVariables}`}>
      <body className={`${fontVariables} antialiased`}>
        <JsonLd />
        <Preloader />
        <ScrollProgress />
        <CursorGlow />
        <Nav />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
