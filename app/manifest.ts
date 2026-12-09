import type { MetadataRoute } from "next";
import { SCHOOL_NAME, SCHOOL_SHORT_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SCHOOL_NAME} — Mahabubnagar`,
    short_name: SCHOOL_SHORT_NAME,
    description:
      "Universal Central School (UCS) in Mahabubnagar, Telangana — English Medium education from Nursery to Grade VII since 1994.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfbfa",
    theme_color: "#0b1b3d",
    icons: [
      {
        src: "/ucs-logo.png",
        sizes: "160x160",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
