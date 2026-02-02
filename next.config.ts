import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/bergeron-plumbing",
  assetPrefix: "/bergeron-plumbing/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
