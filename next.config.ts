import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/profile",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/weapons",
        destination: "/#skills",
        permanent: true,
      },
      {
        source: "/levels",
        destination: "/#projects",
        permanent: true,
      },
      {
        source: "/alliance",
        destination: "/#testimonials",
        permanent: true,
      },
      {
        source: "/medals",
        destination: "/#certifications",
        permanent: true,
      },
      {
        source: "/journal",
        destination: "/#blog",
        permanent: true,
      },
      {
        source: "/gear",
        destination: "/#tools",
        permanent: true,
      },
      {
        source: "/stats",
        destination: "/#github",
        permanent: true,
      },
      {
        source: "/duel",
        destination: "/#contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
