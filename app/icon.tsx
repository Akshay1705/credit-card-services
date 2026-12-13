import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex" }}>
        <BrandMark size={96} />
      </div>
    ),
    { ...size }
  );
}