'use client'

import { useMemo, useState } from 'react'
import CopyButton from './CopyButton'
import Pill from './Pill'
import Segmented from './Segmented'
import { FORMULAS, FORMULA_CATEGORIES } from '@/data/formulas'
import { usePref } from '@/hooks/usePref'
import { toSemicolon } from '@/lib/formula'
import { sourceUrl } from '@/lib/links'
import { normalize } from '@/lib/search'

export default function FormulasView() {
  const [sep, setSep] = usePref('formulaSep', ',')
  const [cat, setCat] = useState('')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean)
    return FORMULAS.filter((f) => {
      if (cat && f.cat !== cat) return false
      if (words.length === 0) return true
      const text = normalize(`${f.name} ${f.desc} ${f.formula} ${f.result}`)
      return words.every((w) => text.includes(w))
    })
  }, [cat, query])

  const show = (formula) => (sep === ';' ? toSemicolon(formula) : formula)

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Công thức Excel hay dùng</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Bấm sao chép rồi dán vào Excel. Nếu Excel báo lỗi công thức, hãy đổi dấu phân cách bên dưới.
      </p>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm hàm, ví dụ: tong, tra cuu, ngay..."
            aria-label="Tìm công thức"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-excel focus:ring-2 focus:ring-excel/30 dark:border-slate-700 dark:bg-slate-900"
          />
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500 dark:text-slate-400">Dấu phân cách:</span>
            <Segmented
              label="Dấu phân cách"
              value={sep}
              onChange={setSep}
              options={[
                [',', 'Phẩy ,'],
                [';', 'Chấm phẩy ;'],
              ]}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Pill active={cat === ''} onClick={() => setCat('')}>Tất cả</Pill>
          {FORMULA_CATEGORIES.map((c) => (
            <Pill key={c.id} active={cat === c.id} onClick={() => setCat(cat === c.id ? '' : c.id)}>
              {c.name}
            </Pill>
          ))}
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">{list.length} công thức</p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {list.map((f) => (
          <article
            key={f.id}
            className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-mono text-lg font-bold text-excel">{f.name}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>

            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 text-sm text-emerald-300">
              <code>{show(f.formula)}</code>
            </pre>
            <p className="mt-2 text-sm">
              <span className="font-semibold">Kết quả:</span> {f.result}
            </p>

            {f.note && (
              <p className="mt-2 rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {f.note}
              </p>
            )}

            <div className="mt-4 flex items-center justify-between">
              <CopyButton text={show(f.formula)} label="Sao chép công thức" />
              <a
                href={sourceUrl(f.q)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-excel underline underline-offset-2"
              >
                Nguồn chính thức ↗
              </a>
            </div>
          </article>
        ))}
      </div> 

      {list.length === 0 && (
        <p className="mt-10 text-center text-slate-500 dark:text-slate-400">
          Không tìm thấy công thức phù hợp.
        </p>
      )}
    </main>
  )
}