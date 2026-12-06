export const SITE = {
  name: 'Mẹo Văn Phòng',
  // Chữ hiện trong biểu tượng (logo) ở thanh trên cùng
  logoText: 'VPP',
  description:
    'Mẹo, phím tắt và công thức Word, Excel, PowerPoint, Outlook, Teams, OneNote bằng tiếng Việt, ngắn gọn, dễ tra cứu.',
  // Địa chỉ thật của site (dùng cho sitemap, canonical, thẻ chia sẻ).
  // Đặt biến NEXT_PUBLIC_SITE_URL trên Vercel khi có tên miền.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
}