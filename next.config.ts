import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  turbopack: {
    resolveAlias: {
      "maplibre-gl": "./src/lib/empty-stub.ts",
    },
  },
  webpack: (config) => {
    config.resolve.alias["maplibre-gl"] = false;
    return config;
  },
};

export default nextConfig;
