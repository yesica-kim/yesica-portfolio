import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/hoya/app", destination: "/hoya/app/index.html" }];
  },
};

export default nextConfig;
