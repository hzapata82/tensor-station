import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  transpilePackages: ["@prisma/client", "@prisma/adapter-pg"],
  ignoreBuildErrors: ["./prisma/seed.ts"],
};

export default nextConfig;
