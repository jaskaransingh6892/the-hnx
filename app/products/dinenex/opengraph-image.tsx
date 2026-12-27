import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/components/og/Card";
import { site } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `DineNex — restaurant management platform by ${site.name}`;

export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="DineNex"
        heading="One platform from the till to the trial balance."
        footnote="Products"
      />
    ),
    size,
  );
}
