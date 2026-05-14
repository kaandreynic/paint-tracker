import './globals.css'

export const metadata = {
  title: 'Paint Tracker',
  description: 'Учет краски',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}