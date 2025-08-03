import type { Metadata } from 'next'
import { Philosopher } from 'next/font/google'
import './globals.css'

const geistSans = Philosopher({
  subsets: ['latin'],
  weight: ['400', '700']
})

export const metadata: Metadata = {
  title: 'BetterAuth NextJS',
  description: 'BetterAuth NextJS'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body suppressHydrationWarning className={`${geistSans.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
