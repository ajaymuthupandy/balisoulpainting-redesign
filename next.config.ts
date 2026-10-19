import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // one modern format halves the number of cached variants on Vercel
    formats: ["image/webp"],
    // only the widths this layout actually renders
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days; photos never change at the same URL
  },
};

export default nextConfig;
