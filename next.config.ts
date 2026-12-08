import type { NextConfig } from "next";

// Blog images live in the Neon bucket; next/image needs its host allowed.
const s3 = process.env.AWS_ENDPOINT_URL_S3 ? new URL(process.env.AWS_ENDPOINT_URL_S3) : null;

const nextConfig: NextConfig = {
  // Server actions default to a 1 MB body; blog images go up to 5 MB.
  experimental: { globalNotFound: true, serverActions: { bodySizeLimit: "6mb" } },
  images: {
    remotePatterns: s3 ? [{ protocol: s3.protocol.slice(0, -1) as "https", hostname: s3.hostname }] : [],
  },
};

export default nextConfig;
