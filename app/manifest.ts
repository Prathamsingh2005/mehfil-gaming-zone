import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mehfil Gaming Zone & Rooftop Cafe",
    short_name: "Mehfil Gaming",
    description:
      "Premium PS5 gaming, snooker, 8 ball pool and rooftop cafe in Jaunpur.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#dc2626",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/images/hero/logo.jpeg",
        sizes: "192x192",
        type: "image/jpeg",
      },
      {
        src: "/images/hero/logo.jpeg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}