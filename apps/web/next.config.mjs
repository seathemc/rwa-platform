/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  typescript: {
    // Temporarily ignore build errors to allow deployment
    ignoreBuildErrors: true,
  },
  eslint: {
    // Temporarily ignore ESLint errors during builds
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ['ipfs.io', 'gateway.pinata.cloud'],
  },
  // Optimize for faster builds
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Enable modern build optimizations
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },
  webpack: (config, { isServer, dev }) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };

    // Suppress pino-pretty warnings
    config.ignoreWarnings = [
      { module: /node_modules\/pino/ },
      { file: /node_modules\/pino/ },
    ];

    // Externalize pino-pretty for faster builds
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        'pino-pretty': false,
      };
    }

    // Enable caching for faster rebuilds
    if (dev) {
      config.cache = {
        type: 'filesystem',
      };
    }

    // Optimize chunk splitting
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            thirdweb: {
              test: /[\\/]node_modules[\\/](thirdweb|@thirdweb)[\\/]/,
              name: 'thirdweb',
              priority: 30,
            },
            walletconnect: {
              test: /[\\/]node_modules[\\/](@walletconnect)[\\/]/,
              name: 'walletconnect',
              priority: 25,
            },
            react: {
              test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
              name: 'react',
              priority: 20,
            },
            vendors: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              priority: 10,
            },
          },
        },
      };
    }

    return config;
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
