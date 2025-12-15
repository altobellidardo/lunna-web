import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  rewrites () {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagenes.passline.com',
      },
    ],
  },
}

export default nextConfig
