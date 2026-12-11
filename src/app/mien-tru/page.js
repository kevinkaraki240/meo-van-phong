import { SITE } from '@/lib/site'

export const metadata = {
  title: 'Miễn trừ trách nhiệm',
  description: 'Website không liên kết với Microsoft; lưu ý khi áp dụng mẹo.',
  alternates: { canonical: '/mien-tru' },
}

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Miễn trừ trách nhiệm</h1>
      <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
        <p>
          {SITE.name} là website độc lập, không thuộc và không được Microsoft tài trợ hay xác
          nhận. Microsoft, Word, Excel, PowerPoint, Outlook, Teams, OneNote là nhãn hiệu của
          Microsoft Corporation, được nhắc đến chỉ để chỉ đúng phần mềm.
        </p>
        <p>
          Nội dung mang tính tham khảo. Giao diện và phím tắt có thể khác theo phiên bản, ngôn
          ngữ, hệ điều hành và chính sách của công ty bạn. Hãy thử trên bản sao trước khi áp dụng
          cho tệp quan trọng, và luôn sao lưu dữ liệu. Chúng tôi không chịu trách nhiệm về thiệt
          hại phát sinh khi áp dụng nội dung này.
        </p>
        <p>
          Với sự cố liên quan hệ thống công ty (tài khoản, quyền, bảo mật), hãy liên hệ bộ phận
          IT của bạn thay vì tự xử lý.
        </p>
      </div>
    </main>
  )
}