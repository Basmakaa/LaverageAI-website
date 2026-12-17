import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 90, 95, 100],
  },
  async headers() {
    const privatePageHeaders = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
      },
      { key: "Cache-Control", value: "private, no-store" },
    ];

    return [
      { source: "/pricing", headers: privatePageHeaders },
      { source: "/corporate", headers: privatePageHeaders },
      { source: "/solstice", headers: privatePageHeaders },
      { source: "/solstice/:path*", headers: privatePageHeaders },
      { source: "/solstice-access", headers: privatePageHeaders },
    ];
  },
  async rewrites() {
    return [{ source: "/solstice", destination: "/solstice/index.html" }];
  },
};

export default nextConfig;
