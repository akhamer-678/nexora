import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Partial Prerendering / cache components (enabled by the Next 16 scaffold).
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Remote imagery is served through the Next image optimizer (AVIF/WebP + srcset).
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'core-normal.trae.ai',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 14400,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
