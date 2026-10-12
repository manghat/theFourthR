import { ImageResponse } from "next/og";

import { ogFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f3efe6", color: "#2438a6", fontFamily: "Newsreader", fontStyle: "italic", fontSize: 150, paddingBottom: 18 }}>
      R
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
