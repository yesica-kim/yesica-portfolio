import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/hoya/app", destination: "/hoya/app/index.html" },
      {
        source: "/hoya/api/:path*",
        destination: "https://yesica-mini-macmini.tail91e824.ts.net/api/:path*",
      },
    ];
  },
};

export default nextConfig;
