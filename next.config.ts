import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Assets are pre-sized and compressed by scripts/build_assets.py and served locally.
    unoptimized: true,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
