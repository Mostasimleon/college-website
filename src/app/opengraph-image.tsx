import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share card for every page that doesn't define its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #070f22 0%, #15274b 100%)",
          color: "#ffffff",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              background: "#0c1a36",
              border: "2px solid #c09238",
              color: "#d1a94e",
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            N
          </div>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#dfc175", textTransform: "uppercase" }}>
            {siteConfig.tagline}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{siteConfig.name}</div>
          <div style={{ marginTop: 28, width: 160, height: 4, background: "#c09238" }} />
        </div>
      </div>
    ),
    size,
  );
}
