'use client'

import { motion } from 'framer-motion'
import { Clock, Gem, Smartphone, Headphones } from 'lucide-react'
import { trustItems } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Clock,
  Gem,
  Smartphone,
  Headphones,
}

export default function Trust() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-5xl font-semibold">
            Why <span className="gradient-text">WebNexa?</span>
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            We don&apos;t just build websites. We craft digital experiences that set your brand apart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, index) => {
            const IconComponent = iconMap[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  {IconComponent && (
                    <IconComponent className="text-accent" size={28} />
                  )}
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-text-secondary leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
