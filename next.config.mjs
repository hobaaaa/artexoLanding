import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/en-Home", destination: "/en", permanent: true },
      { source: "/en/blog-Blog", destination: "/en/blog", permanent: true },
      { source: "/tr/blog/online-appointment-scheduling-for-dental-clinics", destination: "/tr/blog/dis-klinikleri-icin-online-randevu-sistemi", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  turbopack: {
    root,
  },
};

export default nextConfig;
