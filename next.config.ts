import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/currently", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/resume", destination: "/cv", permanent: true },
      { source: "/resume.pdf", destination: "/cv.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
