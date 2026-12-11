import Link from 'next/link'
import { SITE } from '@/lib/site'

const LINKS = [
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/lien-he', label: 'Liên hệ' },
  { href: '/chinh-sach-rieng-tu', label: 'Chính sách riêng tư' },
  { href: '/mien-tru', label: 'Miễn trừ trách nhiệm' },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 px-4 py-8 text-center text-sm text-slate-500 print:hidden dark:border-slate-800 dark:text-slate-400">
      <nav aria-label="Liên kết cuối trang" className="mb-4 flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-slate-900 hover:underline dark:hover:text-white">
            {l.label}
          </Link>
        ))}
      </nav>
      <p>
        Nội dung do tác giả tự viết, có kèm liên kết đến tài liệu chính thức của nhà sản xuất.
      </p>
      <p className="mt-1">
        Trang này không liên kết với Microsoft. Word, Excel, PowerPoint, Outlook, Teams,
        OneNote là nhãn hiệu của Microsoft.
      </p>
      <p className="mt-1">© {SITE.name}</p>
    </footer>
  )
}