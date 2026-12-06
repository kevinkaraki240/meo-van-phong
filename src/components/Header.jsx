import Link from 'next/link'
import Logo from './Logo'
import Nav from './Nav'
import ThemeToggle from './ThemeToggle'
import { SITE } from '@/lib/site'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur print:hidden dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name}, về trang chủ`}>
          <Logo />
          <span className="text-lg font-bold tracking-tight">{SITE.name}</span>
        </Link>
        <Nav />
        <ThemeToggle />
      </div>
    </header>
  )
}