import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/works", destination: "https://wayanphantom.vercel.app/work", statusCode: 301 },
      { source: "/portfolio", destination: "https://wayanphantom.vercel.app/work", statusCode: 301 },
      { source: "/portfolio/:slug", destination: "https://wayanphantom.vercel.app/work", statusCode: 301 },
      { source: "/gallery", destination: "https://wayanphantom.vercel.app/#community", statusCode: 301 },
      { source: "/contact", destination: "https://wayanphantom.vercel.app/#contact", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
