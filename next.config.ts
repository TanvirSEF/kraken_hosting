import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  // Config loaded refreshed again 2
  /* config options here */
  reactCompiler: true,
  images: {
    minimumCacheTTL: 0,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.worldvectorlogo.com',
        pathname: '/logos/**',
      },
    ],
  },
  headers: async () => [
    {
      source: '/:all*(svg|jpg|png)',
      locale: false,
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        }
      ],
    },
  ],
  async rewrites() {
    return [
      {
        source: '/admin',
        destination: '/tina-admin/index.html',
      },
      {
        source: '/tina/admin/:path*',
        destination: '/tina-admin/:path*',
      },
    ];
  },

};

export default withNextIntl(nextConfig);
