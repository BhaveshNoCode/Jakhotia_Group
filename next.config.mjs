/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
  // Helpful for SEO-friendly, clean URLs
  trailingSlash: false,
};

export default nextConfig;
