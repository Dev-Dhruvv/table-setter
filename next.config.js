/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Vercel deployment: API routes work automatically in serverless mode
  // No 'output: export' needed - that would break MongoDB API
  experimental: {
    // Skip type checking during build for faster deploys
    typedRoutes: false,
  },
};

module.exports = nextConfig;
