'use client'

import Link from 'next/link'
import { ReactNode } from 'react'

interface AnimatedButtonProps {
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary'
}

export default function AnimatedButton({ 
  href, 
  onClick, 
  children, 
  className = '',
  variant = 'primary'
}: AnimatedButtonProps) {
  const baseClasses = 'relative inline-block px-8 py-4 text-white text-lg font-bold uppercase tracking-wider transition-all duration-500 overflow-hidden no-underline'
  const variantClasses = variant === 'primary' 
    ? 'text-amber-400 hover:bg-amber-400 hover:text-black hover:shadow-[0_0_5px_#fbbf24,0_0_25px_#fbbf24,0_0_50px_#fbbf24,0_0_200px_#fbbf24]'
    : 'text-blue-400 hover:bg-blue-400 hover:text-black hover:shadow-[0_0_5px_#60a5fa,0_0_25px_#60a5fa,0_0_50px_#60a5fa,0_0_200px_#60a5fa]'

  const content = (
    <>
      {children}
      <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-current to-transparent animate-[animate1_1s_linear_infinite]"></span>
      <span className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-transparent via-current to-transparent animate-[animate2_1s_linear_infinite_0.25s]"></span>
      <span className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-transparent via-current to-transparent animate-[animate3_1s_linear_infinite_0.5s]"></span>
      <span className="absolute bottom-0 left-0 w-0.5 h-full bg-gradient-to-t from-transparent via-current to-transparent animate-[animate4_1s_linear_infinite_0.75s]"></span>
    </>
  )

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses} ${className}`}>
        {content}
      </Link>
    )
  }

  return (
    <button 
      onClick={onClick} 
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  )
}




