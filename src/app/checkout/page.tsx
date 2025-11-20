'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

const plans = [
  {
    lookup_key: 'essential',
    name: 'Essential',
    price: '$69.90',
    period: '/month',
    description: 'Perfect for launching your automation',
  },
  {
    lookup_key: 'pro',
    name: 'Pro',
    price: '$119.90',
    period: '/month',
    description: 'The complete solution to accelerate your growth',
  },
  {
    lookup_key: 'business',
    name: 'Business+',
    price: 'Custom',
    period: '',
    description: '100% customized pack for maximum automation',
  },
]

function CheckoutPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const handleCheckout = async (lookupKey: string) => {
    if (lookupKey === 'business') {
      // Pour Business+, rediriger vers contact
      router.push('/login')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/stripe/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          lookup_key: lookupKey,
          email: email || undefined,
          name: name || undefined,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json() as { error?: string }
        throw new Error(errorData.error || 'Failed to create checkout session')
      }

      const data = await response.json() as { url?: string }
      if (data.url && typeof window !== 'undefined') {
        window.location.href = data.url
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
    }
  }

  const canceled = searchParams.get('canceled')

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-gray-400">Select the perfect plan for your real estate agency</p>
        </div>

        {canceled && (
          <div className="mb-6 p-4 bg-yellow-900/20 border border-yellow-600 rounded-lg text-yellow-400">
            <p>Order canceled -- continue to shop around and checkout when you're ready.</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-600 rounded-lg text-red-400">
            <p>{error}</p>
          </div>
        )}

        {/* Optional: Email form for better customer experience */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Information (Optional)</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-black text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                  Name (Optional)
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-black text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              This information will be used to create your account after payment
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.lookup_key}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-gray-400 ml-1">{plan.period}</span>}
                </div>
              </div>
              <button
                onClick={() => handleCheckout(plan.lookup_key)}
                disabled={loading}
                className="w-full animated-button blue"
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                {loading ? 'Loading...' : plan.lookup_key === 'business' ? 'Contact Us' : 'Checkout'}
                <span className="border-left"></span>
                <span className="border-right"></span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    }>
      <CheckoutPageContent />
    </Suspense>
  )
}

