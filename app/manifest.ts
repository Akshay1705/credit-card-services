import type { MetadataRoute } from "next";
import { business } from "@/data";
import { brandColors } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: business.name,
    description: business.description,
    start_url: "/",
    display: "standalone",
    background_color: brandColors.soft,
    theme_color: brandColors.navy,
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png" },
      { src: "/icons/512", sizes: "512x512", type: "image/png" },
    ],
  };
}