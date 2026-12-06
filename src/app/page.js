import { Suspense } from 'react'
import Link from 'next/link'
import DailyTip from '@/components/DailyTip'
import TipCard from '@/components/TipCard'
import TipExplorer from '@/components/TipExplorer'
import { APPS } from '@/data/apps'
import { TIPS } from '@/data/tips'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="py-14 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Làm việc nhanh hơn với Word, Excel và Office
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Mẹo, phím tắt và công thức cho Word, Excel, PowerPoint, Outlook, Teams và OneNote,
          viết ngắn gọn bằng tiếng Việt.
        </p>
      </section>

      <DailyTip />

      <section>
        <h2 className="mb-4 text-xl font-bold">Chọn ứng dụng</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((a) => (
            <Link
              key={a.id}
              href={`/?app=${a.id}#tips`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-white"
                style={{ backgroundColor: `var(--color-${a.color})` }}
              >
                {a.icon}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{a.desc}</p>
              <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {TIPS.filter((t) => t.app === a.id).length} mẹo
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="tips" className="mt-14 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">Tất cả mẹo</h2>

        {/*
          useSearchParams buộc phần bên trong Suspense chỉ chạy trên trình duyệt.
          Phần fallback bên dưới là HTML dựng sẵn chứa TOÀN BỘ mẹo,
          nên Google đọc được đầy đủ nội dung mà không cần chạy JavaScript.
        */}
        <Suspense
          fallback={
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TIPS.map((tip) => (
                <TipCard key={tip.id} tip={tip} />
              ))}
            </div>
          }
        >
          <TipExplorer />
        </Suspense>
      </section>
    </main>
  )
}