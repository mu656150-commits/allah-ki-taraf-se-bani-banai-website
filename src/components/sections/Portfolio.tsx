'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, Maximize2 } from 'lucide-react'
import { portfolioItems } from '@/lib/data'

const categories = [
  { name: 'All', value: 'all' },
  { name: 'E-commerce', value: 'ecommerce' },
  { name: 'SaaS', value: 'saas' },
  { name: 'Branding', value: 'branding' },
  { name: 'Portfolio', value: 'portfolio' },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  const filteredItems =
    activeCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section id="portfolio" className="section-padding bg-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="font-playfair text-3xl md:text-5xl font-semibold">
            Our <span className="gradient-text">Work</span>
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            A showcase of our finest digital creations across industries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                activeCategory === category.value
                  ? 'bg-accent text-black'
                  : 'bg-surface-2 text-text-secondary hover:text-white hover:bg-border'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeCategory === category.value && (
                <motion.div
                  layoutId="portfolio-filter"
                  className="absolute inset-0 bg-accent rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  style={{ zIndex: 0 }}
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item.id)}
                whileHover={{ y: -5 }}
              >
                <div className="aspect-video overflow-hidden relative">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={600}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    initial={false}
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileHover={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    >
                      <Maximize2 size={20} className="text-white" />
                    </motion.div>
                  </motion.div>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                >
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <motion.span
                      className="text-accent text-sm font-medium mb-1"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {item.industry}
                    </motion.span>
                    <motion.h3
                      className="font-playfair text-xl font-semibold text-white mb-3"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.15 }}
                    >
                      {item.title}
                    </motion.h3>
                    <motion.div
                      className="flex flex-wrap gap-2 mb-4"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {item.features.slice(0, 2).map((feature) => (
                        <span
                          key={feature}
                          className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </motion.div>
                    <motion.a
                      href="#"
                      className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.25 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Project <ExternalLink size={16} />
                    </motion.a>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
              >
                <X size={32} />
              </button>
              {(() => {
                const item = portfolioItems.find((p) => p.id === selectedItem)
                if (!item) return null
                return (
                  <div className="bg-surface rounded-2xl overflow-hidden border border-border">
                    <div className="aspect-video">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-8">
                      <span className="text-accent text-sm font-medium">{item.industry}</span>
                      <h3 className="font-playfair text-3xl font-semibold text-white mt-2 mb-4">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {item.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
