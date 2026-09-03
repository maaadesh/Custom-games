import type { NextConfig } from "next";

/**
 * Content Security Policy.
 *
 * The site is self-contained: fonts are local, there is no analytics script and
 * no third-party embed. The only outbound image host is YouTube's thumbnail CDN,
 * used by the creator section.
 */
const csp = [
  "default-src 'self'",
  // Next injects inline bootstrap scripts; styles are inlined by Tailwind.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://yt3.googleusercontent.com",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "yt3.googleusercontent.com" },
    ],
    // long cache — thumbnails are immutable per video id
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // paths the previous site used
      { source: "/store", destination: "/apply", permanent: false },
      { source: "/vote", destination: "/apply", permanent: false },
      { source: "/admin/advertisers", destination: "/advertise", permanent: false },
      { source: "/discord", destination: "/apply", permanent: false },
    ];
  },
};

export default nextConfig;
