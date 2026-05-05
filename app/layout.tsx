import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Voyager | Premium Travel & Industry News',
  description: 'Your destination for premium travel journalism covering air, sea, and land travel industries. Discover destinations, read expert insights, and stay informed.',
  keywords: ['travel', 'aviation', 'cruise', 'tourism', 'destinations', 'travel news', 'logistics'],
  authors: [{ name: 'Voyager Editorial Team' }],
  openGraph: {
    title: 'Voyager | Premium Travel & Industry News',
    description: 'Your destination for premium travel journalism covering air, sea, and land travel industries.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Voyager | Premium Travel & Industry News',
    description: 'Your destination for premium travel journalism covering air, sea, and land travel industries.',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
