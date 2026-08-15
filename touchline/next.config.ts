import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The page is viewed through a proxied preview host, and in a sandboxed
  // iframe the document's origin is "null". Next requests its own JS, CSS and
  // fonts with a crossorigin attribute, so that null origin fails the CORS
  // check, the bundle never loads and the page never hydrates, which leaves
  // client components (the mobile menu button) doing nothing when tapped.
  allowedDevOrigins: ["*.e2b.app", "*.app.github.dev", "localhost"],

  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
