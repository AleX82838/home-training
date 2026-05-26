import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Home Training',
  description: 'Entrenamiento Alexander & Heber',
  manifest: '/manifest.json',
  themeColor: '#000000',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Home Training',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='es'>
      <body>{children}</body>
    </html>
  )
}