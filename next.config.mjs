const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.unsplash.com'
      },
      {
        protocol: 'https',
        hostname: '**.pexels.com'
      }
    ]
  },
  experimental: {
    swcMinify: false
  },
  swcMinify: false
};
export default nextConfig;

