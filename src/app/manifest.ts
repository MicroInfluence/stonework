import type { MetadataRoute } from "next";
import { COMPANY } from "@/config/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${COMPANY.legalName} (${COMPANY.rcNumber})`,
    short_name: COMPANY.shortName,
    description: COMPANY.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1c1e24",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
