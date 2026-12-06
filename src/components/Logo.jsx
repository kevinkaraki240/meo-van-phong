import { SITE } from '@/lib/site'

// Logo: ô vuông bo góc màu xanh, chữ trắng đậm. Đổi chữ tại SITE.logoText (src/lib/site.js).
export default function Logo({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-excel text-[13px] font-extrabold tracking-tight text-white shadow-sm ' +
        className
      }
    >
      {SITE.logoText}
    </span>
  )
}