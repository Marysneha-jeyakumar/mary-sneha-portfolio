import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // About, Journey and Case Studies were merged into Home and Projects.
  // Keep old links working.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/journey", destination: "/#journey", permanent: true },
      { source: "/case-studies", destination: "/projects#catalogue", permanent: true },
    ];
  },
};

export default nextConfig;
