import { TIPS } from '@/data/tips'
import { SITE } from '@/lib/site'

// Danh sách địa chỉ để Google biết có những trang nào.
// Chưa ghi lastModified vì dữ liệu mẹo chưa có ngày cập nhật thật
// (ghi ngày giả sẽ làm Google mất tin tưởng).
const PAGES = ['', '/phim-tat', '/cong-thuc', '/gioi-thieu', '/lien-he', '/chinh-sach-rieng-tu', '/mien-tru']

export default function sitemap() {
  return [
    ...PAGES.map((p) => ({ url: `${SITE.url}${p}` })),
    ...TIPS.map((t) => ({ url: `${SITE.url}/meo/${t.id}` })),
  ]
}