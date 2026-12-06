import { TIPS } from '@/data/tips'
import { SITE } from '@/lib/site'

// Danh sách địa chỉ để Google biết có những trang nào.
// Chưa ghi lastModified vì dữ liệu mẹo chưa có ngày cập nhật thật
// (ghi ngày giả sẽ làm Google mất tin tưởng).
export default function sitemap() {
  return [
    { url: SITE.url },
    { url: `${SITE.url}/phim-tat` },
    { url: `${SITE.url}/cong-thuc` },
    ...TIPS.map((t) => ({ url: `${SITE.url}/meo/${t.id}` })),
  ]
}