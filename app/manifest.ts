import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ConnectFlow",
    short_name: "ConnectFlow",
    description: "Follow up with new contacts and invite them to meetings.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#d41367",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
