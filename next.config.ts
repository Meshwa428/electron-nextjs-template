import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",
  images: {
    unoptimized: true,
  },
  // assetPrefix: './', <-- causes bugs, do not uncomment or add in future builds
};

export default nextConfig;
