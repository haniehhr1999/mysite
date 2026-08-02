import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: "My Personal Portfolio",

    short_name: "My Portfolio",

    description: "A bilingual personal portfolio showcasing my skills, experience and projects.",

    start_url: "/",

    scope: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#111827",

    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}