import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.groupName,
    short_name: siteConfig.brandName,
    description:
      "Paradise Promises corporate platform connecting Paradise Formations, Paradise Promises Travels and Tours, and Shirka Daman Almaladh.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e6",
    theme_color: "#0b3d2e",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
