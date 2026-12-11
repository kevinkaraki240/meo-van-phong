import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/site'

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: mẹo Word, Excel, PowerPoint, Outlook`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'vi_VN',
  },
  // Mã xác minh quyền sở hữu với Google Search Console
  verification: {
    google: 'jYPDMzC1JNRJ03MVHuctCfQvHNaMWv6H8MWaVx73lno',
  },
}

// Đặt giao diện sáng/tối trước khi trang hiện, tránh bị nháy màu
const themeScript = `
try {
  var saved = localStorage.getItem('theme');
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (dark) document.documentElement.classList.add('dark');
} catch (e) {}
`

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}