import { SITE } from '@/lib/site'
import ContactEmail from '@/components/ContactEmail'

export const metadata = {
  title: 'Chính sách riêng tư',
  description: 'Website thu thập và lưu những dữ liệu nào trên trình duyệt của bạn.',
  alternates: { canonical: '/chinh-sach-rieng-tu' },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Chính sách riêng tư</h1>
      <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
        <p>
          Trang này mô tả cách {SITE.name} xử lý dữ liệu tại thời điểm hiện tại. Nếu sau này
          thêm công cụ thống kê hoặc quảng cáo, trang này sẽ được cập nhật trước khi áp dụng.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Dữ liệu lưu trên máy bạn</h2>
        <p>
          Website lưu trong trình duyệt của bạn (localStorage) các lựa chọn: giao diện sáng/tối,
          mẹo bạn đánh dấu “đã lưu” hoặc “đã biết”, lựa chọn Windows/Mac và dấu phân cách công
          thức. Dữ liệu này nằm trên máy bạn, không gửi về máy chủ của chúng tôi. Bạn có thể xóa
          bằng cách xóa dữ liệu trang web trong trình duyệt.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Dữ liệu chúng tôi thu thập</h2>
        <p>
          Website không có tài khoản, không có biểu mẫu thu thập thông tin cá nhân. Như mọi
          website, nhà cung cấp lưu trữ có thể ghi nhật ký kỹ thuật (địa chỉ IP, loại trình
          duyệt, thời gian truy cập) để vận hành và bảo mật.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Khi bạn gửi email</h2>
        <p>
          Nếu bạn liên hệ qua email, chúng tôi chỉ dùng nội dung và địa chỉ email của bạn để
          phản hồi và sửa nội dung.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Liên kết ngoài</h2>
        <p>
          Website có liên kết đến trang hỗ trợ của Microsoft. Khi bạn bấm vào, chính sách của
          trang đó áp dụng.
        </p>
        <p>
          Thắc mắc về quyền riêng tư: <ContactEmail />
        </p>
      </div>
    </main>
  )
}