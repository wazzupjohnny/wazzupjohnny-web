import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Сайт размещён на GitHub Pages: каждая страница — готовый HTML.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
