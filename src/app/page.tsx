'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Home() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      router.push('/dashboard')
    }
  }, [router])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xl mr-2">
                  D
                </div>
                <span className="text-xl font-semibold text-white">Dimo</span>
                <span className="text-xl font-semibold text-gray-400">.ai</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <a href="#legend" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Legend</a>
              <span className="text-gray-600">|</span>
              <a href="#agents" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">AI Agents</a>
              <span className="text-gray-600">|</span>
              <a href="#features" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Features</a>
              <span className="text-gray-600">|</span>
              <a href="#pricing" className="px-3 py-2 text-sm text-sm text-white hover:text-blue-400 transition-colors">Pricing</a>
              <span className="text-gray-600">|</span>
              <a href="#faq" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">F.A.Q</a>
              <span className="text-gray-600">|</span>
              <a href="#process" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Process</a>
              <span className="text-gray-600">|</span>
              <a href="#integrations" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Integrations</a>
              <span className="text-gray-600">|</span>
              <Link href="/login" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Sign in</Link>
            </div>

            {/* CTA Button & Phone */}
            <div className="hidden md:flex flex-col items-end">
              <Link
                href="/login"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors mb-1"
              >
                Book a demo
              </Link>
              <div className="flex items-center text-xs text-gray-400">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800 px-4 py-4 space-y-3">
            <a href="#agents" className="block text-white hover:text-blue-400">AI Agents</a>
            <a href="#pricing" className="block text-white hover:text-blue-400">Pricing</a>
            <a href="#faq" className="block text-white hover:text-blue-400">F.A.Q</a>
            <a href="#integrations" className="block text-white hover:text-blue-400">Integrations</a>
            <Link href="/login" className="block text-white hover:text-blue-400">Sign in</Link>
            <Link href="/login" className="block bg-blue-600 text-white px-4 py-2 rounded-md text-center">Book a demo</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="text-center">
          {/* Agent Avatars */}
          <div className="flex justify-center items-center gap-3 mb-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-xl border-2 border-gray-700"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
            <div className="ml-2 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1">
              <span className="text-sm text-white">9 agents</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Autonomous AI agents at your{' '}
            <br className="hidden md:block" />
            real estate agency's service
          </h1>

          {/* Trustpilot Rating */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="text-white font-medium">Excellent</span>
            <span className="text-white">4.9 out of 5</span>
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-gray-400 text-sm">Trustpilot</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/checkout" className="animated-button amber">
              Try 7 days for free
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
            <a href="#agents" className="animated-button blue flex items-center gap-2">
              See all agents
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
          </div>
        </div>
      </section>

      {/* Focus Section */}
      <section className="relative z-10 bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-blue-400 mb-4">Available 24/7, 7 days a week: your AI team never sleeps.</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Focus on what{' '}
            <br className="hidden md:block" />
            really matters.
          </h2>
          <div className="flex justify-center gap-4">
            <a href="/checkout" className="animated-button amber" style={{ padding: '15px 20px', fontSize: '14px' }}>
              Try for free
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
            <a href="#agents" className="animated-button blue flex items-center gap-2" style={{ padding: '15px 20px', fontSize: '14px' }}>
              See all agents
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section id="agents" className="relative z-10 bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Discover our AI agents</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Each agent is specialized in a specific task to automate your real estate agency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Agent 1 - Chatbot */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Chatbot Agent</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Your AI assistant that responds to your clients continuously on WhatsApp and your website.
                It welcomes, informs, guides and collects essential information.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Handle frequent requests
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Qualify needs in real-time
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Respond instantly to visitors
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Transfer complex cases to your team
                </li>
              </ul>
            </div>

            {/* Agent 2 - Lead Qualification */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Lead Qualification</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  L
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Automatically qualifies your real estate prospects. Collects essential information
                and prioritizes leads according to their interest level.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Automatic information extraction
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Lead scoring
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Profile enrichment
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  CRM integration
                </li>
              </ul>
            </div>

            {/* Agent 3 - Analytics */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Analytics Agent</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Analyze your performance in real-time. Track your conversions, conversations
                and optimize your sales strategy.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Real-time dashboards
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Automated reports
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Conversion predictions
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Personalized insights
                </li>
              </ul>
            </div>

            {/* Agent 4 - Multi-Channel */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Multi-Channel Agent</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  M
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Connect all your communication channels: WhatsApp, Telegram, Instagram, Line, WeChat.
                One agent for all your channels.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Multi-channel synchronization
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Unified history
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Centralized management
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  24/7 support
                </li>
              </ul>
            </div>

            {/* Agent 5 - SEO */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">SEO Agent</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  S
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Writes, optimizes and publishes your real estate listings directly on your website.
                Improve your natural SEO continuously.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Optimized listing production
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Automatic publishing
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Instant SEO audit
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Continuous optimization
                </li>
              </ul>
            </div>

            {/* Agent 6 - Sales */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Sales Agent</h3>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  E
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Automates your real estate prospecting. Finds the right profiles, sends personalized
                messages and grows your network.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Automated prospecting
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Personalized messages
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Prospect identification
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Follow-up automation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="relative z-10 bg-black py-20 overflow-hidden">
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Integrations</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Connect Dimo AI to all your existing tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">WhatsApp</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Dimo AI automates the management of your messages, comments and publications on WhatsApp, while maintaining a natural and professional tone for your real estate agency.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Telegram */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">Telegram</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Connect your Telegram bot to Dimo AI to automatically respond to customer inquiries, manage property listings and qualify leads in real-time.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Instagram */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">Instagram</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Dimo AI automates the management of your messages, comments and publications on Instagram, while maintaining a professional and engaging presence for your real estate brand.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Line */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.345 0 .63.285.63.63 0 .349-.285.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.018-.133.028-.207.028-.272 0-.514-.17-.596-.432-.061-.207-.061-.433 0-.64.082-.262.324-.432.596-.432.075 0 .143.01.207.028.258.085.432.325.432.596zm1.407 1.125c-.064.018-.133.028-.207.028-.272 0-.514-.17-.596-.432-.061-.207-.061-.433 0-.64.082-.262.324-.432.596-.432.075 0 .143.01.207.028.258.085.432.325.432.596 0 .27-.174.51-.432.596zM14.463 8.108v3.703c0 .345-.282.629-.627.629-.346 0-.627-.284-.627-.629V8.108c0-.345.281-.63.63-.63.345 0 .624.285.624.63zm-2.404.63H9.425c-.345 0-.63.285-.63.63v2.768c0 .344.285.629.63.629h.018c.346 0 .63-.285.63-.629v-.808h1.125v.808c0 .344.282.629.63.629.345 0 .627-.285.627-.629V9.368c0-.345-.282-.63-.63-.63zm-2.456 2.443v-1.813h-1.125v1.813c0 .344.282.629.63.629.345 0 .627-.285.627-.629M5.136 9.738h2.386c.346 0 .63.285.63.63 0 .349-.284.63-.63.63H6.506v1.125h1.016c.345 0 .63.283.63.629 0 .345-.285.63-.63.63H4.509c-.345 0-.63-.285-.63-.63V8.108c0-.345.285-.63.63-.63h2.386c.345 0 .63.285.63.63 0 .349-.285.63-.63.63H5.136v1.125h.011zm-.63-2.253c0 .27-.174.51-.432.596-.064.018-.133.028-.207.028-.272 0-.514-.17-.596-.432-.061-.207-.061-.433 0-.64.082-.262.324-.432.596-.432.075 0 .143.01.207.028.258.085.432.325.432.596zm12.816-5.03C15.246.806 8.754.806 4.678 4.882.6 8.96.6 15.451 4.678 19.529c3.916 3.917 10.148 3.917 14.065 0 3.917-3.916 3.917-10.148 0-14.064zM12.004 19.529c-4.144 0-7.529-3.384-7.529-7.529S7.86 4.471 12.004 4.471c4.144 0 7.529 3.384 7.529 7.529s-3.385 7.529-7.529 7.529z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">Line</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Integrate Line messaging to reach customers in Asia. Dimo AI manages conversations, sends property listings and qualifies leads automatically.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* WeChat */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.496-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.179c0-.651.52-1.18 1.162-1.18zm6.673 4.313c-2.789 0-5.063 2.203-5.063 4.91 0 .94.34 1.816.91 2.513l-.363 1.324a.59.59 0 0 0-.005.213c0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.74-1.018a.864.864 0 0 1 .717-.098 5.134 5.134 0 0 0 1.623.26c2.789 0 5.063-2.203 5.063-4.91 0-2.706-2.274-4.91-5.063-4.91zm-2.655 3.415c.519 0 .94.41.94.915a.93.93 0 0 1-.94.916.93.93 0 0 1-.94-.916c0-.505.421-.915.94-.915zm5.31 0c.519 0 .94.41.94.915a.93.93 0 0 1-.94.916.93.93 0 0 1-.94-.916c0-.505.421-.915.94-.915z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">WeChat</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Connect WeChat to reach Chinese customers. Dimo AI handles property inquiries, sends automated responses and manages customer relationships.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Google Sheets */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.17 2.5l-10 5.85v9.65c0 .5.24.96.66 1.24l10 5.85c.5.29 1.11.29 1.6 0l10-5.85c.42-.28.66-.74.66-1.24V8.35c0-.5-.24-.96-.66-1.24l-10-5.85a1.52 1.52 0 00-1.6 0zm-1.06 1.5c.08-.05.18-.05.26 0l9.18 5.37-9.18 5.37c-.08.05-.18.05-.26 0L3.67 9.37l9.44-5.37zm-.26 12.3l-9.18-5.37v9.07c0 .35.18.67.48.85l9.18 5.37c.17.1.36.15.55.15s.38-.05.55-.15l9.18-5.37c.3-.18.48-.5.48-.85V11.93l-9.18 5.37c-.08.05-.18.05-.26 0zm-9.44-4.55l9.18 5.37v9.07l-9.18-5.37V11.75zm18.36 0v9.07l-9.18 5.37v-9.07l9.18-5.37z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 uppercase">Integration</span>
                    <h3 className="text-lg font-bold text-white">Google Sheets</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Thanks to the integration with Google Sheets, Dimo AI allows its agents to manage property listings, automate follow-ups and track customer data in real-time.
              </p>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                View details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">5x more productive, 10x cheaper</h2>
            <p className="text-xl text-gray-400">
              Each pack includes a personalized onboarding session with our AI experts
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button className="text-white font-semibold">Monthly</button>
              <button className="text-gray-400">Annual</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Essential */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-2 text-white">Essential</h3>
              <p className="text-gray-400 mb-6">Perfect for launching your automation</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">$69.90</span>
                <span className="text-gray-400"> /month</span>
              </div>
              <a
                href="/checkout"
                className="animated-button blue block w-full text-center mb-4"
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                7 days free - Try for free
                <span className="border-left"></span>
                <span className="border-right"></span>
              </a>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  WhatsApp Chatbot
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Website Chatbot
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Lead Qualification
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Basic Dashboard
                </li>
              </ul>
            </div>

            {/* Pro */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 border-2 border-blue-500 rounded-xl p-8 transform scale-105 relative">
              <div className="absolute top-4 right-4 bg-blue-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pro</h3>
              <p className="text-blue-200 mb-6">The complete solution to accelerate your growth</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">$119.90</span>
                <span className="text-blue-200"> /month</span>
              </div>
              <a
                href="/checkout"
                className="animated-button blue block w-full text-center mb-4"
                style={{ padding: '12px 24px', fontSize: '14px', color: '#60a5fa' }}
              >
                7 days free - Try for free
                <span className="border-left"></span>
                <span className="border-right"></span>
              </a>
              <ul className="space-y-3 text-sm text-blue-100">
                <li className="flex items-center">
                  <span className="text-white mr-2">✓</span>
                  Includes Essential pack
                </li>
                <li className="flex items-center">
                  <span className="text-white mr-2">✓</span>
                  3 messaging channels
                </li>
                <li className="flex items-center">
                  <span className="text-white mr-2">✓</span>
                  Google Sheets integration
                </li>
                <li className="flex items-center">
                  <span className="text-white mr-2">✓</span>
                  Advanced Analytics
                </li>
                <li className="flex items-center">
                  <span className="text-white mr-2">✓</span>
                  Priority support
                </li>
              </ul>
            </div>

            {/* Business+ */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-2 text-white">Business+</h3>
              <p className="text-gray-400 mb-6">100% customized pack for maximum automation</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">Custom</span>
              </div>
              <a
                href="/login"
                className="animated-button blue block w-full text-center mb-4"
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                Contact us
                <span className="border-left"></span>
                <span className="border-right"></span>
              </a>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Includes Pro pack
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Unlimited channels
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Custom API
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  Dedicated support
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  White label option
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">F.A.Q</h2>
            <p className="text-xl text-gray-400">Frequently asked questions</p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "What is Dimo AI?",
                a: "Dimo AI is a simple and intuitive platform that automates key tasks for your real estate agency through a team of personalized AI agents, from marketing to customer service, without requiring technical skills."
              },
              {
                q: "Do I need to be an AI expert to use Dimo AI?",
                a: "Absolutely not! Dimo AI was designed to be accessible to everyone: no code to write, no complex configuration. You simply interact with your AI assistants via messages or through a clear interface."
              },
              {
                q: "Dimo AI vs ChatGPT: what's the difference?",
                a: "Dimo AI uses AI like ChatGPT, but goes much further. With Dimo AI, you have access to ready-to-use AI assistants, connected to your tools (email, WhatsApp, CRM...) and capable of acting on your behalf: sending emails, responding to messages, publishing on your networks, automating prospecting, etc."
              },
              {
                q: "Do I need to configure integrations myself?",
                a: "Everything is designed to be simple and guided. Once connected to your Dimo AI account, simply authorize access to your tools in a few clicks. During your onboarding, our advisors will also help you synchronize your tools."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-black border border-gray-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 bg-gradient-to-r from-blue-600 to-blue-800 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to transform your real estate agency?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join the agencies using AI to generate more leads and sell more
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/checkout"
              className="animated-button blue"
              style={{ padding: '20px 30px', fontSize: '18px', color: '#60a5fa', background: 'white' }}
            >
              Try for free
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
            <a
              href="/login"
              className="animated-button blue"
              style={{ padding: '20px 30px', fontSize: '18px', color: 'white', background: 'transparent' }}
            >
              Book a demo
              <span className="border-left"></span>
              <span className="border-right"></span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Dimo AI</h3>
              <p className="text-sm text-gray-400">
                SaaS platform of AI agents for real estate agencies
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">They talk about us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#agents" className="hover:text-white transition-colors">AI Agents</a></li>
                <li><a href="#integrations" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/legal" className="hover:text-white transition-colors">Legal Notice & Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Dimo AI, all rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
