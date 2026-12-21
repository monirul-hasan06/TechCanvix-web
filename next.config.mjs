/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev }) => {
    if (dev) {
      // First compile on Windows can outlast the default chunk timeout.
      config.output.chunkLoadTimeout = 120000;
    }
    return config;
  },
};

export default nextConfig;

