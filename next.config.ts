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
        hostname: "hubspot-credentials-na1.s3.amazonaws.com",
        pathname: "/prod/certificates/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/works", destination: "/work", statusCode: 301 },
      { source: "/portfolio", destination: "/work", statusCode: 301 },
      { source: "/portfolio/:slug", destination: "/work", statusCode: 301 },
      { source: "/gallery", destination: "/#community", statusCode: 301 },
      { source: "/contact", destination: "/#contact", statusCode: 301 },
      {
        source: "/blog/lead-scoring-n8n-gohighlevel",
        destination: "/work/ai-lead-scoring-and-routing",
        statusCode: 301,
      },
      {
        source: "/blog/founder-daily-briefing-automation",
        destination: "/work/daily-founder-briefing",
        statusCode: 301,
      },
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
