/** @type {import('next').NextConfig} */
const nextConfig = {
  // Không bật cacheComponents/partialPrefetching: site này dùng trang tĩnh (SSG) đơn giản
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;