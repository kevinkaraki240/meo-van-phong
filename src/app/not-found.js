import Link from 'next/link'

export const metadata = {
  title: 'Không tìm thấy trang',
}

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Không tìm thấy trang này</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Mẹo bạn tìm có thể đã bị đổi tên hoặc xóa.
      </p>
      <Link href="/" className="mt-6 inline-block text-excel underline underline-offset-2">
        ← Về trang chủ
      </Link>
    </main>
  )
}