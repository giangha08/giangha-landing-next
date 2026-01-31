import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Giang Ha - Product Manager & Newsletter Author',
  description: 'Product Manager sharing practical insights on building better products through real-world experience. Learn by doing, grow by sharing.',
  openGraph: {
    title: 'Giang Ha - Product Manager & Newsletter Author',
    description: 'Product Manager sharing practical insights on building better products through real-world experience.',
    url: 'https://giangha.net',
    siteName: 'Giang Ha',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}