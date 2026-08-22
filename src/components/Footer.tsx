'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Linkedin, Twitter, Instagram, Dribbble, Mail, Phone } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'Business Websites', href: '/services' },
    { name: 'E-commerce', href: '/services' },
    { name: 'Portfolio Sites', href: '/services' },
    { name: 'Web Applications', href: '/services' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' },
  ],
}

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Dribbble', icon: Dribbble, href: '#' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={containerVariants}
      className="bg-surface border-t border-border"
    >
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold gradient-text font-playfair">
              WebNexa
            </Link>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed">
              We build digital experiences that feel premium. Elevate your brand with luxury web design.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="text-text-secondary hover:text-accent transition-colors duration-300 relative"
                  aria-label={social.name}
                  whileHover={{ y: -3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-white text-sm transition-colors duration-300 relative inline-block group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-white text-sm transition-colors duration-300 relative inline-block group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Mail size={16} className="text-accent" />
                <a href="mailto:hello@webnexa.com" className="hover:text-white transition-colors">
                  hello@webnexa.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-text-secondary text-sm">
                <Phone size={16} className="text-accent" />
                <a href="tel:+1234567890" className="hover:text-white transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-text-secondary text-sm">
            &copy; {new Date().getFullYear()} WebNexa. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
