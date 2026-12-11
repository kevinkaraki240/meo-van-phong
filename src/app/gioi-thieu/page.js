import Link from 'next/link'
import { SITE } from '@/lib/site'
import { TIPS } from '@/data/tips'

export const metadata = {
  title: 'Giới thiệu',
  description: 'Giới thiệu website, nội dung được viết như thế nào và cách kiểm tra mẹo.',
  alternates: { canonical: '/gioi-thieu' },
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Giới thiệu</h1>
      <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
        <p>
          {SITE.name} là website tổng hợp {TIPS.length} mẹo, phím tắt và công thức cho Word, Excel,
          PowerPoint, Outlook, Teams và OneNote, viết bằng tiếng Việt, ngắn gọn để người đi làm
          tra cứu nhanh.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Nội dung được làm thế nào</h2>
        <p>
          Mỗi mẹo được viết lại bằng lời của chúng tôi, không sao chép từ nơi khác, kèm liên kết
          đến trang hỗ trợ chính thức để bạn đối chiếu. Phần lớn bản nháp có sự hỗ trợ của công cụ
          AI, sau đó được rà soát. Tuy vậy, giao diện và vị trí nút bấm thay đổi theo phiên bản
          Office, nên có thể có chỗ chưa khớp với máy bạn.
        </p>
        <h2 className="pt-2 text-xl font-bold text-slate-900 dark:text-white">Nếu thấy mẹo sai</h2>
        <p>
          Hãy báo cho chúng tôi qua trang <Link href="/lien-he" className="font-semibold text-excel underline underline-offset-2">Liên hệ</Link>{' '}
          hoặc nút “Báo mẹo sai” ở cuối từng mẹo, kèm phiên bản Office bạn đang dùng. Chúng tôi sẽ kiểm tra và sửa.
        </p>
        <p>
          Website không liên kết với Microsoft. Xem thêm <Link href="/mien-tru" className="font-semibold text-excel underline underline-offset-2">Miễn trừ trách nhiệm</Link>.
        </p>
      </div>
    </main>
  )
}