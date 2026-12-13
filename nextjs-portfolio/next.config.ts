import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // plain HTML/CSS/JS in out/, for Firebase Hosting (no Node server)
  output: "export",
  // lets a verification build run beside `next dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "csspicker.dev",
      },
    ],
  },
};

export default nextConfig;
