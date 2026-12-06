import FormulasView from '@/components/FormulasView'

export const metadata = {
  title: 'Công thức Excel hay dùng: SUM, IF, XLOOKUP, VLOOKUP...',
  description:
    'Các hàm Excel hay dùng cho công việc văn phòng, có ví dụ và nút sao chép. Đổi được dấu phân cách phẩy hoặc chấm phẩy.',
  alternates: { canonical: '/cong-thuc' },
}

export default function FormulasPage() {
  return <FormulasView />
}