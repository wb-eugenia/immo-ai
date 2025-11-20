'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

function CheckoutSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const sessionIdParam = searchParams.get('session_id')
    if (sessionIdParam) {
      setSessionId(sessionIdParam)
    } else {
      router.push('/checkout')
    }
  }, [searchParams, router])

  const handleManageBilling = async () => {
    if (!sessionId) return

    setLoading(true)
    try {
      // Vérifie si l'utilisateur est connecté
      const token = localStorage.getItem('token')
      if (!token) {
        // Si pas connecté, redirige vers login avec message
        router.push('/login?message=Please login to manage your billing')
        return
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/stripe/create-portal-session`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ session_id: sessionId }),
      })

      if (!response.ok) {
        throw new Error('Failed to create portal session')
      }

      const data = await response.json() as { url?: string }
      if (data.url && typeof window !== 'undefined') {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Error creating portal session:', error)
      alert('Please login first to manage your billing')
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-4">Subscription Successful!</h1>
          <p className="text-gray-400 text-lg">
            Thank you for subscribing to Dimo AI. Your subscription is now active.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 mb-8">
          <h3 className="text-xl font-semibold mb-4">What's Next?</h3>
          <p className="text-gray-400 mb-4">
            Your account has been created automatically. Check your email for login credentials.
          </p>
          <ul className="text-left space-y-3 text-gray-300 mb-6">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Login with your email to access the dashboard
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Configure your chatbot
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Connect your messaging channels
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Start generating leads automatically
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <Link
            href="/login"
            className="animated-button blue inline-block"
            style={{ padding: '15px 30px', fontSize: '16px' }}
          >
            Go to Login
            <span className="border-left"></span>
            <span className="border-right"></span>
          </Link>
          <div>
            <button
              onClick={handleManageBilling}
              disabled={loading}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              {loading ? 'Loading...' : 'Manage billing (requires login)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    }>
      <CheckoutSuccessContent />
    </Suspense>
  )
}
