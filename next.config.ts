import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        port: '',
        pathname: '/**',
      },
            {
        protocol: 'https',
        hostname: 'scontent.fcgp38-1.fna.fbcdn.net',
        port: '',
        pathname: '/v/**',
      },
    ],
  },
};

export default nextConfig;
