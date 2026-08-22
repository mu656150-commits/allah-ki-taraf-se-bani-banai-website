import { Metadata } from 'next'
import AboutHero from '@/components/sections/AboutHero'
import Trust from '@/components/sections/Trust'
import Testimonials from '@/components/sections/Testimonials'

export const metadata: Metadata = {
  title: 'About Us — WebNexa | Premium Digital Agency',
  description: 'Learn about WebNexa — a team of passionate designers and developers dedicated to crafting premium digital experiences that elevate brands and drive results.',
  keywords: ['about webnexa', 'digital agency', 'web design team', 'premium web developers'],
  openGraph: {
    title: 'About Us — WebNexa | Premium Digital Agency',
    description: 'Learn about WebNexa — a team of passionate designers and developers dedicated to crafting premium digital experiences.',
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — WebNexa',
    description: 'A team of passionate designers and developers dedicated to crafting premium digital experiences.',
  },
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Trust />
      <Testimonials />
    </>
  )
}
