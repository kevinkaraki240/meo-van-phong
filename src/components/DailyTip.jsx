'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { TIPS } from '@/data/tips'
import { tipOfTheDay } from '@/lib/daily'

const noop = () => () => {}

// Mẹo hôm nay phụ thuộc ngày của người xem nên tính trên trình duyệt.
// Máy chủ trả về null (không hiện gì), trình duyệt hiện mẹo của ngày.
export default function DailyTip() {
  const id = useSyncExternalStore(noop, () => tipOfTheDay(TIPS).id, () => null)
  const tip = TIPS.find((t) => t.id === id)
  if (!tip) return <div className="mb-10 h-32" aria-hidden="true" />

  return (
    <section className="mb-10 rounded-2xl border border-excel/30 bg-excel/5 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-excel">Mẹo hôm nay</p>
      <h2 className="mt-1 text-xl font-bold">
        <Link href={`/meo/${tip.id}`} className="hover:underline">
          {tip.title}
        </Link>
      </h2>
      <p className="mt-1 text-slate-600 dark:text-slate-300">{tip.summary}</p>
      <Link
        href={`/meo/${tip.id}`}
        className="mt-3 inline-block text-sm font-medium text-excel underline underline-offset-2"
      >
        Xem chi tiết →
      </Link>
    </section>
  )
}