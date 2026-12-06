'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/', label: 'Mẹo' },
  { href: '/phim-tat', label: 'Phím tắt' },
  { href: '/cong-thuc', label: 'Công thức Excel' },
]

export default function Nav() {
  const pathname = usePathname()
  // Trang mẹo riêng (/meo/...) cũng tính là mục "Mẹo"
  const isActive = (href) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/meo/') : pathname.startsWith(href)

  return (
    <nav aria-label="Menu chính" className="order-last flex w-full gap-5 text-sm font-medium sm:order-none sm:w-auto">
      {NAV.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={isActive(n.href) ? 'page' : undefined}
          className={
            isActive(n.href)
              ? 'text-excel'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }
        >
          {n.label}
        </Link>
      ))}
    </nav>
  )
}