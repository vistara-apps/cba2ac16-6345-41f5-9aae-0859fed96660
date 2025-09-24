import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ArtGuard AI',
  description: 'Protect your art, enhance your creativity - AI-powered infringement detection and artistic feedback',
  openGraph: {
    title: 'ArtGuard AI',
    description: 'Protect your art, enhance your creativity',
    images: ['/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame`,
    'fc:frame:button:1': 'Get Started',
    'fc:frame:post_url': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame`,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-bg">
          {children}
        </div>
      </body>
    </html>
  )
}

