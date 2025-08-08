/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'],
    unoptimized: false,
  },
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig
