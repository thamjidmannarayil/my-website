/** @type {import('next').NextConfig} */

const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

module.exports = (phase) => ({
  reactStrictMode: false,
  swcMinify: true,
  // Keep development and production artifacts separate so simultaneous
  // `next dev` and `next build` processes cannot corrupt each other's cache.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000, // Enable polling for file changes (useful for WSL)
        aggregateTimeout: 300,
      }
    }
    return config
  },
})
