import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageTransition from '@/components/PageTransition'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#050505',
}

export const metadata: Metadata = {
  title: {
    default: 'WebNexa — Premium Digital Agency',
    template: '%s — WebNexa',
  },
  description: 'We build digital experiences that feel premium. Business websites, e-commerce, portfolios, and custom web applications.',
  keywords: ['premium web design', 'digital agency', 'web development', 'e-commerce', 'portfolio websites'],
  authors: [{ name: 'WebNexa' }],
  creator: 'WebNexa',
  publisher: 'WebNexa',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://webnexa.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
    title: 'WebNexa — Premium Digital Agency',
    description: 'We build digital experiences that feel premium.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebNexa — Premium Digital Agency',
    description: 'We build digital experiences that feel premium.',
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
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'WebNexa',
    description: 'Premium digital agency specializing in luxury web design and development',
    url: 'https://webnexa.com',
    logo: 'https://webnexa.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-234-567-890',
      contactType: 'sales',
      email: 'hello@webnexa.com',
    },
    sameAs: [
      'https://twitter.com/webnexa',
      'https://linkedin.com/company/webnexa',
      'https://instagram.com/webnexa',
    ],
  }

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-background text-text-primary antialiased">
        <Navbar />
        <PageTransition>
          {children}
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
