import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets a verification build run beside `next dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "csspicker.dev",
      },
    ],
  },
};

export default nextConfig;
