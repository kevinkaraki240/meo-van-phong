import { SITE } from '@/lib/site'

export default function ContactEmail() {
  if (!SITE.email) {
    return <span className="text-slate-500">(email liên hệ đang được cập nhật)</span>
  }
  return (
    <a href={`mailto:${SITE.email}`} className="font-semibold text-excel underline underline-offset-2">
      {SITE.email}
    </a>
  )
}