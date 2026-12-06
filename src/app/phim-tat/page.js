import ShortcutsView from '@/components/ShortcutsView'

export const metadata = {
  title: 'Bảng phím tắt Word, Excel, PowerPoint, Outlook, Teams, OneNote',
  description:
    'Bảng phím tắt Office cho Windows và Mac: chung, Word, Excel, PowerPoint, Outlook, Teams, OneNote. Tìm nhanh và in ra giấy.',
  alternates: { canonical: '/phim-tat' },
}

export default function ShortcutsPage() {
  return <ShortcutsView />
}