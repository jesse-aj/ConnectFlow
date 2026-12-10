import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page reads per-user data, so none should be prerendered.
  cacheComponents: false,
  // Hide the floating dev badge (it shows code and route details in development only).
  devIndicators: false,
  // Tailwind CSS v4 needs its Turbopack loader to process globals.css.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
