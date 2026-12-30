import type { NextConfig } from "next";
import { LOCALE_COOKIE } from "./lib/i18n";

const pages = "about|products|wholesale|contact|credits";

const nextConfig: NextConfig = {
  // The [lang] root layout means the 404 page needs its own document.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70],
  },
  // English is served without a prefix. /en/... is internal, so send it to the clean URL.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: `/en/:page(${pages})`, destination: "/:page", permanent: true },
      {
        source: "/",
        has: [{ type: "cookie", key: LOCALE_COOKIE, value: "ta" }],
        destination: "/ta",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: `/:page(${pages})`, destination: "/en/:page" },
    ];
  },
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
