import { Metadata } from 'next'
import Portfolio from '@/components/sections/Portfolio'

export const metadata: Metadata = {
  title: 'Our Portfolio — WebNexa | Premium Web Design Showcase',
  description: 'View our portfolio of premium web design projects. From e-commerce stores to SaaS dashboards, see how we craft luxury digital experiences.',
  keywords: ['web design portfolio', 'e-commerce projects', 'saas websites', 'branding projects', 'web development showcase'],
  openGraph: {
    title: 'Our Portfolio — WebNexa | Premium Web Design Showcase',
    description: 'View our portfolio of premium web design projects. From e-commerce stores to SaaS dashboards.',
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Portfolio — WebNexa',
    description: 'View our portfolio of premium web design projects.',
  },
  alternates: {
    canonical: '/portfolio',
  },
}

export default function PortfolioPage() {
  return <Portfolio />
}
