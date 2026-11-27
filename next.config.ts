import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Week 05: editing moved into the signed-in dashboard; old links still work.
  async redirects() {
    return [
      { source: '/projects/create', destination: '/dashboard/projects/new', permanent: true },
      { source: '/projects/:id/edit', destination: '/dashboard/projects/:id/edit', permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
