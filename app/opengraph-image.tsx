/** Generated Open Graph / social preview image (1200×630), built from profile.ts. */
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, rgba(198,244,50,0.22), transparent 45%), #0a0b0d",
          color: "#ecedee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#c6f432",
              color: "#0a0b0d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 26, color: "#c6f432", fontFamily: "monospace" }}>{"// portfolio"}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#c6f432" }}>{profile.hero.roles.join(" · ")}</div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#9ba1ab", maxWidth: 980 }}>{profile.hero.valueProp}</div>
        </div>
      </div>
    ),
    size,
  );
}
