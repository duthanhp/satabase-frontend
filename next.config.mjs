/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.bunnycdn.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.b-cdn.net',
        port: '',
        pathname: '/**',
      },
      // Add your specific bunny.net pull zone domain here
      // Replace 'your-pull-zone' with your actual pull zone name
      {
        protocol: 'https',
        hostname: 'statabase.b-cdn.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
