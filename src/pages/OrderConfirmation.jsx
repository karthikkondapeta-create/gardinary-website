import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function OrderConfirmation() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [orderNumber] = useState(() => {
    // Generate order number from session ID
    return sessionId ? sessionId.slice(-6).toUpperCase() : 'N/A'
  })

  return (
    <section className="section-y min-h-screen flex items-center">
      <div className="container-px max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Checkmark */}
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-forest-100 rounded-full flex items-center justify-center">
              <p className="text-5xl text-forest-600">✓</p>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl mb-4 text-ink-900">
            Congratulations on Your Order!
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-ink-600 mb-8">
            Thank you for your purchase. We're excited to get your order shipped out soon.
          </p>

          {/* Order Number */}
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-8 mb-8">
            <p className="text-sm text-ink-600 mb-2">Order Number</p>
            <p className="font-display text-3xl text-forest-600 tracking-wide">
              #{orderNumber}
            </p>
            {sessionId && (
              <p className="text-xs text-ink-500 mt-4">
                Session ID: {sessionId}
              </p>
            )}
          </div>

          {/* Details */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
            <h3 className="font-semibold text-ink-900 mb-4">What's Next?</h3>
            <ul className="space-y-3 text-ink-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">1</span>
                <span>You'll receive a confirmation email shortly with your order details</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">2</span>
                <span>We'll begin processing your order and prepare it for shipment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">3</span>
                <span>You'll receive a tracking number via email once your order ships</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-0.5">4</span>
                <span>Typical delivery time is 5-7 business days</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <p className="text-ink-600 mb-8">
            Have questions? Contact us at{' '}
            <a href="mailto:hello@gardinary.co" className="text-forest-600 font-semibold hover:text-forest-500">
              hello@gardinary.co
            </a>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="px-8 py-3 bg-forest-600 text-bone font-semibold uppercase tracking-wide hover:bg-forest-500 rounded"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="px-8 py-3 border-2 border-forest-600 text-forest-600 font-semibold uppercase tracking-wide hover:bg-forest-50 rounded"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}