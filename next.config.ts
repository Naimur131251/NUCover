import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages-এর জন্য static site হিসেবে build হবে (out/ folder)
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
