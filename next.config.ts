import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ecommerce.routemisr.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.themealdb.com',
        pathname: '/**',
      },
    ],
  },
  eslint: { 
    ignoreDuringBuilds: true,
  },
  typescript: {
   
    ignoreBuildErrors: true,
  },
};

export default nextConfig;