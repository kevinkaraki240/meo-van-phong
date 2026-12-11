import Link from 'next/link'
import { SITE } from '@/lib/site'

// Nút "Báo mẹo sai": mở email có sẵn tiêu đề và địa chỉ mẹo.
// Chưa có email thì dẫn sang trang Liên hệ.
export default function ReportLink({ tip }) {
  const className = 'text-sm font-medium text-slate-600 underline underline-offset-2 dark:text-slate-300'
  if (!SITE.email) {
    return (
      <Link href="/lien-he" className={className}>
        Báo mẹo sai
      </Link>
    )
  }
  const subject = encodeURIComponent(`Báo lỗi mẹo: ${tip.title}`)
  const body = encodeURIComponent(
    `Mẹo: ${tip.title}\nĐịa chỉ: ${SITE.url}/meo/${tip.id}\n\nPhiên bản Office của bạn: \nChỗ chưa đúng: \n`
  )
  return (
    <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`} className={className}>
      Báo mẹo sai
    </a>
  )
}       