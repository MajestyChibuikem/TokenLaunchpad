import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Token Launchpad - Create ERC-20 Tokens Without Code',
  description: 'Launch your own ERC-20 token in minutes with our no-code token creation platform. Built-in tokenomics calculator and deployment dashboard.',
  keywords: 'ERC-20, token creation, blockchain, cryptocurrency, tokenomics, launchpad',
  authors: [{ name: 'Token Launchpad Team' }],
  creator: 'Token Launchpad',
  publisher: 'Token Launchpad',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tokenlaunchpad.com'),
  openGraph: {
    title: 'Token Launchpad - Create ERC-20 Tokens Without Code',
    description: 'Launch your own ERC-20 token in minutes with our no-code token creation platform.',
    url: 'https://tokenlaunchpad.com',
    siteName: 'Token Launchpad',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Token Launchpad',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Token Launchpad - Create ERC-20 Tokens Without Code',
    description: 'Launch your own ERC-20 token in minutes with our no-code token creation platform.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 min-h-screen`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
