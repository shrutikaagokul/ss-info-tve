import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/industries/manufacturing",
        destination: "/industries/industry",
        permanent: true,
      },
      {
        source: "/industries/retail-luxury",
        destination: "/industries/startups-entrepreneurs",
        permanent: true,
      },
      {
        source: "/industries/retail-brands-entrepreneurs",
        destination: "/industries/startups-entrepreneurs",
        permanent: true,
      },
      {
        source: "/industries/hospitality-catering",
        destination: "/industries/hospitality",
        permanent: true,
      },
      {
        source: "/industries/government-ngo",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industries/government",
        destination: "/industries",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
