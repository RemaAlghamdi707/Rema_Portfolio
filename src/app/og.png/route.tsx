import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

// English only: the image renderer does not shape Arabic text correctly.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#f8f7f4", color: "#151515" }}>
        <div style={{ display: "flex", fontSize: 40 }}>
          REMA<span style={{ color: "#7955d9" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 82, letterSpacing: -3 }}>{profile.name.en}</div>
          <div style={{ display: "flex", fontSize: 36, color: "#7955d9", marginTop: 16 }}>{profile.title.en}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#5f5f5f", borderTop: "1px solid #d8d6d2", paddingTop: 28 }}>
          {profile.location.en}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
