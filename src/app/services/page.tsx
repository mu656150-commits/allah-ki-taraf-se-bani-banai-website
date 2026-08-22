import { Metadata } from 'next'
import Services from '@/components/sections/Services'

export const metadata: Metadata = {
  title: 'Our Services — WebNexa | Web Design & Development',
  description: 'Explore our premium web design services: business websites, e-commerce, portfolios, landing pages, custom web applications, and website redesigns.',
  keywords: ['web design services', 'e-commerce development', 'portfolio websites', 'custom web applications', 'website redesign'],
  openGraph: {
    title: 'Our Services — WebNexa | Web Design & Development',
    description: 'Explore our premium web design services: business websites, e-commerce, portfolios, and custom web applications.',
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services — WebNexa',
    description: 'Premium web design services: business websites, e-commerce, portfolios, and custom web applications.',
  },
  alternates: {
    canonical: '/services',
  },
}

export default function ServicesPage() {
  return <Services />
}
