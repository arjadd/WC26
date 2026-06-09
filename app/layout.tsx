import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'WC 2026 Lucky Draw Cambodia | 1XBET',
  description: 'Place bets on World Cup 2026 matches, collect tickets, and win big prizes every week + a Grand Prize at the end of the tournament!',
  generator: 'v0.app',
  icons: {
    icon: 'https://ymk-chps.ru/wp-content/uploads/2026/05/favicon.webp',
    apple: 'https://ymk-chps.ru/wp-content/uploads/2026/05/favicon.webp',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
