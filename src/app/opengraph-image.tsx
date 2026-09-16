import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Open Graph card, rendered on demand and cached at the edge.
 *
 * Generated rather than committed as a binary so the wordmark, tagline and
 * palette stay in sync with the site itself — change the brand in one place
 * and the share card follows.
 */

export const runtime = "nodejs";
export const revalidate = 86400;

export const alt = `${site.brand} — a cinematic Minecraft SMP set in the ${site.universe}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Google serves TTF (which satori can read) rather than WOFF2 when the request
 * looks like an old browser. Kept to two faces to keep generation fast.
 */
async function loadFont(family: string, weight: number) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`,
    { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1)" } },
  ).then((r) => r.text());

  const url = css.match(/src: url\((https:\/\/[^)]+)\)/)?.[1];
  if (!url) throw new Error(`No font URL for ${family}`);
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OpengraphImage() {
  const [display, body] = await Promise.all([
    loadFont("Cinzel", 700),
    loadFont("Inter", 400),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(160deg, #04050a 0%, #0b1020 42%, #2a1c0d 78%, #6b4a1c 100%)",
          fontFamily: "Inter",
          position: "relative",
        }}
      >
        {/* horizon glow */}
        <div
          style={{
            position: "absolute",
            right: -180,
            bottom: -260,
            width: 900,
            height: 900,
            borderRadius: 900,
            background:
              "radial-gradient(circle, rgba(255,205,120,0.42) 0%, rgba(255,180,90,0.10) 45%, rgba(0,0,0,0) 70%)",
            display: "flex",
          }}
        />

        {/* voxel skyline */}
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: 1200,
            height: 250,
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          {[
            60, 30, 96, 44, 120, 70, 150, 52, 88, 36, 110, 64, 180, 96, 130, 48,
            72, 34, 104, 58,
          ].map((h, i) => (
            <div
              key={i}
              style={{
                width: 60,
                height: h,
                background: i % 3 === 0 ? "#05070d" : "#0a0e1a",
                display: "flex",
              }}
            />
          ))}
        </div>

        {/* keep */}
        <div
          style={{
            position: "absolute",
            right: 210,
            bottom: 96,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ width: 26, height: 54, background: "#05070d", display: "flex" }} />
          <div style={{ width: 92, height: 40, background: "#05070d", display: "flex" }} />
          <div style={{ width: 126, height: 130, background: "#05070d", display: "flex" }} />
        </div>

        {/* top row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #e3c076",
              transform: "rotate(45deg)",
            }}
          >
            <div style={{ width: 12, height: 12, background: "#f7dfa4", display: "flex" }} />
          </div>
          <div
            style={{
              fontSize: 17,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#e3c076",
              display: "flex",
            }}
          >
            {site.universe} · Season I
          </div>
        </div>

        {/* wordmark */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Cinzel",
              fontSize: 132,
              lineHeight: 1,
              letterSpacing: -1,
              color: "#ece7dc",
              display: "flex",
            }}
          >
            MIKERO
          </div>
          <div
            style={{
              fontFamily: "Cinzel",
              fontSize: 132,
              lineHeight: 1,
              letterSpacing: -1,
              color: "#e3c076",
              display: "flex",
            }}
          >
            SMP
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 25,
              lineHeight: 1.4,
              color: "rgba(236,231,220,0.86)",
              maxWidth: 720,
              display: "flex",
            }}
          >
            {site.heroLine}
          </div>
        </div>

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 15,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "rgba(227,192,118,0.85)",
              display: "flex",
            }}
          >
            {site.tagline}
          </div>
          <div
            style={{
              fontSize: 15,
              letterSpacing: 2,
              color: "rgba(236,231,220,0.75)",
              border: "1px solid rgba(120,126,150,0.7)",
              padding: "10px 18px",
              display: "flex",
            }}
          >
            Java Edition {site.server.version}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cinzel", data: display, style: "normal", weight: 700 },
        { name: "Inter", data: body, style: "normal", weight: 400 },
      ],
    },
  );
}
