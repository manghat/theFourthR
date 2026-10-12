import { ImageResponse } from "next/og";

import { LadderCard, OG_SIZE, ogFonts } from "@/lib/og";

export const alt = "The Fourth R — Resist. Reform. Re-create. Reimagine. A manifesto, starting with how we learn.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <LadderCard kicker="The Fourth R — a manifesto" foot="Starting with how we learn. Read it, sign it." />,
    { ...size, fonts: await ogFonts() },
  );
}
