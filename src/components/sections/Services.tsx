'use client'

import { motion } from 'framer-motion'
import {
  Building2,
  ShoppingCart,
  Briefcase,
  Zap,
  Code2,
  RefreshCw,
} from 'lucide-react'
import { services } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Building2,
  ShoppingCart,
  Briefcase,
  Zap,
  Code2,
  RefreshCw,
}

export default function Services() {
  return (
    <section id="services" className="section-padding bg-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-5xl font-semibold">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            From stunning business websites to complex web applications, we deliver solutions that drive results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  {IconComponent && (
                    <IconComponent className="text-accent" size={24} />
                  )}
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
