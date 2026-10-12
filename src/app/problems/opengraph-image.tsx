import { ImageResponse } from "next/og";

import { LadderCard, OG_SIZE, ogFonts } from "@/lib/og";

export const alt = "The Fourth R — fourteen open problems between here and a learning system worth trusting.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <LadderCard kicker="Fourteen open problems" foot="Is one of them yours?" />,
    { ...size, fonts: await ogFonts() },
  );
}
