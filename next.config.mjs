import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer({
  ...(process.env.NODE_ENV === 'development'
    ? {
        async rewrites() {
          return [
            { source: '/games/gitidle', destination: '/games/gitidle/index.html' },
            { source: '/GitIdle', destination: 'http://127.0.0.1:5187/GitIdle/index.html' },
            { source: '/GitIdle/:path*', destination: 'http://127.0.0.1:5187/GitIdle/:path*' },
          ];
        },
      }
    : { output: 'export' }),
  devIndicators: false,
  reactStrictMode: false,
  experimental: {
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
  },
});
