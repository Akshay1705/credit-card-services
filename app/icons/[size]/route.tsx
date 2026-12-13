import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand";

export function generateStaticParams() {
  return [{ size: "192" }, { size: "512" }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size } = await params;
  const px = size === "512" ? 512 : 192;

  return new ImageResponse(
    (
      <div style={{ display: "flex" }}>
        <BrandMark size={px} />
      </div>
    ),
    { width: px, height: px }
  );
}