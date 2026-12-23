import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Сайт лежит на GitHub Pages, поэтому нужна статика
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
