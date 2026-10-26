import { ImageResponse } from "next/og";

import { FQ } from "@/content/first-question";
import { OG_SIZE, ogFonts, QuestionCard } from "@/lib/og";

export const alt = `${FQ.name}: ${FQ.tagline} Fourteen open problems.`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <QuestionCard name={FQ.name} tagline={FQ.tagline} foot="Fourteen open problems. Bring what you know." />,
    { ...size, fonts: await ogFonts() },
  );
}
