'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'

type FormData = {
  name: string
  email: string
  brandName: string
  websiteType: string
  requiredPages: string
  features: string
  budget: string
  details: string
  reference: string
}

const initialFormData: FormData = {
  name: '',
  email: '',
  brandName: '',
  websiteType: '',
  requiredPages: '',
  features: '',
  budget: '',
  details: '',
  reference: '',
}

export default function OrderForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.brandName.trim()) newErrors.brandName = 'Brand name is required'
    if (!formData.websiteType) newErrors.websiteType = 'Please select a website type'
    if (!formData.budget) newErrors.budget = 'Please select a budget range'
    if (!formData.details.trim()) newErrors.details = 'Project details are required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const inputClasses = (field: keyof FormData) =>
    `w-full bg-surface-2 border ${
      errors[field] ? 'border-red-500' : 'border-border'
    } rounded-lg px-4 py-3 text-white placeholder-text-secondary/50 focus:outline-none focus:border-accent transition-colors duration-300`

  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-semibold">
              Start Your <span className="gradient-text">Project</span>
            </h2>
            <p className="mt-4 text-text-secondary text-lg">
              Tell us about your vision. We&apos;ll bring it to life with precision and luxury.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputClasses('name')}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Email / WhatsApp *
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={inputClasses('email')}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Business / Brand Name *
                  </label>
                  <input
                    type="text"
                    name="brandName"
                    value={formData.brandName}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    className={inputClasses('brandName')}
                  />
                  {errors.brandName && (
                    <p className="text-red-400 text-sm mt-1">{errors.brandName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Website Type *
                    </label>
                    <select
                      name="websiteType"
                      value={formData.websiteType}
                      onChange={handleChange}
                      className={inputClasses('websiteType')}
                    >
                      <option value="">Select a type</option>
                      <option value="business">Business Website</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="portfolio">Portfolio</option>
                      <option value="landing">Landing Page</option>
                      <option value="custom">Custom Web App</option>
                      <option value="redesign">Website Redesign</option>
                    </select>
                    {errors.websiteType && (
                      <p className="text-red-400 text-sm mt-1">{errors.websiteType}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Required Pages
                    </label>
                    <input
                      type="text"
                      name="requiredPages"
                      value={formData.requiredPages}
                      onChange={handleChange}
                      placeholder="e.g., Home, About, Services, Contact"
                      className={inputClasses('requiredPages')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Features Needed
                  </label>
                  <textarea
                    name="features"
                    value={formData.features}
                    onChange={handleChange}
                    placeholder="e.g., Contact form, Payment integration, User login..."
                    rows={3}
                    className={inputClasses('features')}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Budget Range *
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={inputClasses('budget')}
                    >
                      <option value="">Select a range</option>
                      <option value="<1k">Under $1,000</option>
                      <option value="1k-5k">$1,000 - $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k+">$10,000+</option>
                    </select>
                    {errors.budget && (
                      <p className="text-red-400 text-sm mt-1">{errors.budget}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Reference Website
                    </label>
                    <input
                      type="url"
                      name="reference"
                      value={formData.reference}
                      onChange={handleChange}
                      placeholder="https://example.com"
                      className={inputClasses('reference')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Project Details *
                  </label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Describe your project, goals, and any specific requirements..."
                    rows={5}
                    className={inputClasses('details')}
                  />
                  {errors.details && (
                    <p className="text-red-400 text-sm mt-1">{errors.details}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full justify-center text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Project Request'
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center py-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="text-accent" size={48} />
                </motion.div>
                <h3 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
                  Project Received!
                </h3>
                <p className="text-text-secondary text-lg max-w-lg mx-auto">
                  Thank you for reaching out. Our team will review your project details and get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormData(initialFormData)
                  }}
                  className="btn-secondary mt-8"
                >
                  Submit Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
