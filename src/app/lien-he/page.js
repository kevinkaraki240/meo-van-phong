import ContactEmail from '@/components/ContactEmail'

export const metadata = {
  title: 'Liên hệ và báo mẹo sai',
  description: 'Cách liên hệ, góp ý hoặc báo mẹo chưa chính xác.',
  alternates: { canonical: '/lien-he' },
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Liên hệ</h1>
      <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
        <p>
          Email: <ContactEmail />
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Khi báo mẹo sai, vui lòng ghi</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Tên hoặc địa chỉ trang của mẹo.</li>
          <li>Phiên bản Office bạn dùng (ví dụ Microsoft 365, Office 2019) và hệ điều hành (Windows hay Mac).</li>
          <li>Bước nào không khớp, hoặc ảnh chụp màn hình nếu có.</li>
        </ul>
        <p>Chúng tôi đọc mọi góp ý nhưng có thể không trả lời từng thư.</p>
      </div>
    </main>
  )
}