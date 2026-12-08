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
    ];
  },
};

export default nextConfig;
