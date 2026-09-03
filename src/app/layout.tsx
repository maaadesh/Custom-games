import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/content/site";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Preloader from "@/components/chrome/Preloader";
import ScrollProgress from "@/components/fx/ScrollProgress";
import CursorGlow from "@/components/fx/CursorGlow";
import JsonLd from "@/components/chrome/JsonLd";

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
  keywords: [
    "MIKERO SMP",
    "MIKERO Minecraft",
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
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.brand} — a cinematic Minecraft SMP set in the ${site.universe}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — Cinematic Minecraft SMP`,
    description: site.description,
    images: ["/og.png"],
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
    <html lang="en" data-scroll-behavior="smooth" className="scroll-smooth">
      <head>
        {/* Fonts are self-hosted; preload the two that paint above the fold. */}
        <link
          rel="preload"
          href="/fonts/cinzel.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <JsonLd />
        <Preloader />
        <ScrollProgress />
        <CursorGlow />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
