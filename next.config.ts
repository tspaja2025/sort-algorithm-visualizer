import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
  output: "export",
  basePath: "/sort-algorithm-visualizer",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig
