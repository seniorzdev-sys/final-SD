/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // WebP only: sources are pre-optimised WebP, and on-demand AVIF encoding is very CPU-heavy (it stalled on a single-core test box).
  images: { formats: ["image/webp"] },
};

module.exports = nextConfig;
