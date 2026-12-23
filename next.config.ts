import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1920],
    imageSizes: [96, 128, 256, 384],
    minimumCacheTTL: 2678400,
  },
  // Addresses from the previous version of the site.
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/pull-requests", destination: "/developer#merged", permanent: false },
      { source: "/projects/oasis-app", destination: "/designer/oasis-app", permanent: false },
      { source: "/projects/apogee-app", destination: "/designer/apogee-app", permanent: false },
      { source: "/projects/apogee-website", destination: "/designer/apogee-website", permanent: false },
      { source: "/projects/:slug", destination: "/projects#:slug", permanent: false },
      { source: "/blogs/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
