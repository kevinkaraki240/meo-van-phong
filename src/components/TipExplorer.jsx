'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Filters from './Filters'
import TipCard from './TipCard'
import { TIPS } from '@/data/tips'
import { useTipState } from '@/hooks/useTipState'
import { filterTips } from '@/lib/search'

// Ghi/xóa một mục lọc trên địa chỉ web mà không tải lại trang
function writeUrl(key, value) {
  const params = new URLSearchParams(window.location.search)
  if (value) params.set(key, value)
  else params.delete(key)
  const qs = params.toString()
  window.history.replaceState(
    null,
    '',
    window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash
  )
}

export default function TipExplorer() {
  const searchParams = useSearchParams()
  const { favorites, known } = useTipState()

  // Ô tìm kiếm giữ trạng thái riêng để gõ mượt; các bộ lọc khác đọc từ địa chỉ web
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const app = searchParams.get('app') ?? ''
  const level = searchParams.get('level') ?? ''
  const tag = searchParams.get('tag') ?? ''
  const favOnly = searchParams.get('fav') === '1'
  const hideKnown = searchParams.get('hide') === '1'

  const results = useMemo(
    () =>
      filterTips(TIPS, { query, app, level, tag }).filter(
        (t) =>
          (!favOnly || favorites.includes(t.id)) &&
          (!hideKnown || !known.includes(t.id))
      ),
    [query, app, level, tag, favOnly, hideKnown, favorites, known]
  )

  function reset() {
    setQuery('')
    window.history.replaceState(null, '', window.location.pathname + window.location.hash)
  }

  return (
    <>
      <Filters
        query={query}
        setQuery={(v) => {
          setQuery(v)
          writeUrl('q', v)
        }}
        app={app} setApp={(v) => writeUrl('app', v)}
        level={level} setLevel={(v) => writeUrl('level', v)}
        tag={tag} setTag={(v) => writeUrl('tag', v)}
        favOnly={favOnly} setFavOnly={(v) => writeUrl('fav', v ? '1' : '')}
        favCount={favorites.length}
        hideKnown={hideKnown} setHideKnown={(v) => writeUrl('hide', v ? '1' : '')}
        count={results.length}
        onReset={reset}
      />

      {results.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
          <p className="text-lg font-medium">
            {favOnly && favorites.length === 0
              ? 'Bạn chưa lưu mẹo nào. Bấm "☆ Lưu" trên thẻ mẹo để thêm vào đây.'
              : 'Không tìm thấy mẹo phù hợp'}
          </p>
          <button onClick={reset} className="mt-3 text-excel underline underline-offset-2">
            Xóa bộ lọc và thử lại
          </button>
        </div>
      )}
    </>
  )
}