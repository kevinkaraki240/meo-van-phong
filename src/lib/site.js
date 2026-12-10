// Thông tin chung của website. Đổi tại đây là đổi toàn site.
export const SITE = {
  name: 'Mẹo Công Sở',
  // Chữ hiện trong biểu tượng (logo) ở thanh trên cùng
  logoText: 'MCS',
  description:
    'Mẹo, phím tắt và công thức Word, Excel, PowerPoint, Outlook, Teams, OneNote bằng tiếng Việt, ngắn gọn, dễ tra cứu.',
  // Địa chỉ thật của site (dùng cho sitemap, canonical, thẻ chia sẻ).
  // Đặt biến NEXT_PUBLIC_SITE_URL trên Vercel khi có tên miền.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  // Email liên hệ. Để trống thì trang Liên hệ hiện "đang cập nhật".
  // Đặt biến NEXT_PUBLIC_CONTACT_EMAIL (trên Vercel hoặc file .env.local), không cần sửa code.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
}