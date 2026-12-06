/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ẩn biểu tượng N của Next.js khi chạy npm run dev (lỗi biên dịch vẫn hiện bình thường)
  devIndicators: false,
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