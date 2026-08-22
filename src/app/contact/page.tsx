import { Metadata } from 'next'
import OrderForm from '@/components/sections/OrderForm'
import FinalCTA from '@/components/sections/FinalCTA'

export const metadata: Metadata = {
  title: 'Contact Us — WebNexa | Start Your Premium Project',
  description: 'Ready to start your premium web project? Contact WebNexa today. Tell us about your vision and we will bring it to life with precision and luxury.',
  keywords: ['contact webnexa', 'start web project', 'web design inquiry', 'get quote', 'premium web design contact'],
  openGraph: {
    title: 'Contact Us — WebNexa | Start Your Premium Project',
    description: 'Ready to start your premium web project? Contact WebNexa today.',
    type: 'website',
    locale: 'en_US',
    siteName: 'WebNexa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — WebNexa',
    description: 'Ready to start your premium web project? Contact WebNexa today.',
  },
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <OrderForm />
      <FinalCTA />
    </>
  )
}
