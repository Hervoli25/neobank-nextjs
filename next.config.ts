import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for Capacitor mobile apps
  output: 'export',

  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // Add trailing slashes for better mobile compatibility
  trailingSlash: true,

  // Disable server-side features not compatible with static export
  // Note: This means no API routes, no server components with dynamic data
};

export default nextConfig;
