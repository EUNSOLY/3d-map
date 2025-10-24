import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    define: {
      CESIUM_BASE_URL: "cesium",
    },
  },
};

export default nextConfig;
