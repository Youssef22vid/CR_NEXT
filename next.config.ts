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
};

export default nextConfig;