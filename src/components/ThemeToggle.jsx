'use client'

import { useSyncExternalStore } from 'react'

// Theo dõi class "dark" trên thẻ <html> (do script trong layout đặt trước khi trang hiện)
function subscribe(callback) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => false // giá trị khi dựng HTML trên máy chủ
  )

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // trình duyệt chặn lưu trữ thì bỏ qua, vẫn đổi được giao diện
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      {dark ? '☀️ Sáng' : '🌙 Tối'}
    </button>
  )
}