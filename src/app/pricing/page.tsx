import { Metadata } from 'next'
import Pricing from '@/components/sections/Pricing'

export const metadata: Metadata = {
  title: 'Pricing Packages — WebNexa | Transparent Web Design Pricing',
  description: 'Transparent pricing for premium web design. Choose from Starter, Professional, Premium, or Custom packages. Starting from $999.',
  keywords: ['web design pricing', 'website cost', 'e-commerce pricing', 'custom web development cost', 'premium website packages'],
  openGraph: {
    title: 'Pricing Packages — WebNexa | Transparent Web Design Pricing',
    description: 'Transparent pricing for premium web design. Choose from Starter, Professional, Premium, or Custom packages.',
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing Packages — WebNexa',
    description: 'Transparent pricing for premium web design. Starting from $999.',
  },
  alternates: {
    canonical: '/pricing',
  },
}

export default function PricingPage() {
  return <Pricing />
}
