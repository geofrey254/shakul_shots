import React from 'react'
import './styles.css'
import Navbar from '@/components/navigation/Navbar'
import { Sora } from 'next/font/google'
import Footer from '@/components/navigation/Footer'
import type { Metadata } from 'next'

const SITE_URL = 'https://www.shakulshots.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'Shakul Shots | Photography & Cinematography',
    template: '%s | Shakul Shots',
  },

  description:
    'Shakul Shots offers professional photography and cinematography services, capturing timeless moments through creative visuals, storytelling, and cinematic artistry.',

  keywords: [
    'photography',
    'cinematography',
    'professional photographer',
    'wedding photography',
    'portrait photography',
    'Shakul Shots',
  ],

  authors: [{ name: 'Shakul Shots' }],
  creator: 'Shakul Shots',

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'Shakul Shots | Photography & Cinematography',
    description:
      'Professional photography and cinematography capturing timeless moments through creative visuals, storytelling, and cinematic artistry.',
    url: SITE_URL,
    siteName: 'Shakul Shots',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg', // place a 1200x630 image at /public/og-image.jpg
        width: 1200,
        height: 630,
        alt: 'Shakul Shots Photography & Cinematography',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Shakul Shots | Photography & Cinematography',
    description:
      'Professional photography and cinematography capturing timeless moments through creative visuals, storytelling, and cinematic artistry.',
    images: ['/og-image.jpg'],
  },
}

const sora = Sora({
  weight: ['200', '300', '400', '500', '600', '700'],
  subsets: ['latin'],
})

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={sora.className}>
      <body>
        <main>
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  )
}
