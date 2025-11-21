import Link from 'next/link'

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="bg-black/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xl mr-2">
                  D
                </div>
                <span className="text-xl font-semibold text-white">Dimo</span>
                <span className="text-xl font-semibold text-gray-400">.ai</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <a href="/#agents" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">AI Agents</a>
              <span className="text-gray-600">|</span>
              <a href="/#integrations" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Integrations</a>
              <span className="text-gray-600">|</span>
              <a href="/#pricing" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Pricing</a>
              <span className="text-gray-600">|</span>
              <a href="/#faq" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">F.A.Q</a>
              <span className="text-gray-600">|</span>
              <Link href="/login" className="px-3 py-2 text-sm text-white hover:text-blue-400 transition-colors">Sign in</Link>
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-end">
              <Link
                href="/login"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {children}
    </div>
  )
}




