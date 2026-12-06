'use client'

import { useCallback, useSyncExternalStore } from 'react'

// Lựa chọn nhỏ của người dùng (Windows/Mac, dấu , hay ;) lưu trong trình duyệt.
// Server luôn render giá trị mặc định (fallback); trình duyệt đọc lại sau khi hiển thị,
// nên không bị lỗi lệch HTML (hydration).
const listeners = new Set()

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function usePref(key, fallback, detect) {
  const value = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const saved = localStorage.getItem(key)
        if (saved !== null) return saved
      } catch {
        // trình duyệt chặn lưu trữ: dùng giá trị đoán/mặc định
      }
      return detect ? detect() : fallback
    },
    () => fallback
  )

  const set = useCallback(
    (next) => {
      try {
        localStorage.setItem(key, next)
      } catch {
        // bỏ qua nếu không lưu được
      }
      listeners.forEach((cb) => cb())
    },
    [key]
  )

  return [value, set]
}