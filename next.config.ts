import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5001",
        pathname: "/**",
      },
    ],
  },
  /* config options here */
  devIndicators:false,
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev'],
  eslint:{
    ignoreDuringBuilds:true
  }
};

export default nextConfig;
