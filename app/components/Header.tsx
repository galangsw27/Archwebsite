'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const Header = () => {
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([logoRef.current, Array.from(navRef.current?.children || [])], {
        y: 30,
        opacity: 0
      })

      // Animate in
      gsap.to(logoRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
      })

      gsap.to(Array.from(navRef.current?.children || []), {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.4
      })
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200"
      style={{ backgroundColor: 'rgba(250, 250, 250, 0.8)' }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-6">
        <div 
          ref={logoRef}
          className="font-black text-2xl md:text-3xl uppercase tracking-tight"
          style={{ 
            fontFamily: 'Darker Grotesque, sans-serif',
            color: '#232323'
          }}
        >
          ADA STUDIO
        </div>
        
        <nav ref={navRef} className="hidden md:flex items-center space-x-8">
          <a 
            href="#studio" 
            className="font-semibold text-sm uppercase tracking-wide hover:opacity-70 transition-all duration-300"
            style={{ 
              fontFamily: 'Darker Grotesque, sans-serif',
              color: '#232323'
            }}
          >
            Studio
          </a>
          <a 
            href="#projects" 
            className="font-semibold text-sm uppercase tracking-wide hover:opacity-70 transition-all duration-300"
            style={{ 
              fontFamily: 'Darker Grotesque, sans-serif',
              color: '#232323'
            }}
          >
            Projects
          </a>
          <a 
            href="#contact" 
            className="font-semibold text-sm uppercase tracking-wide hover:opacity-70 transition-all duration-300"
            style={{ 
              fontFamily: 'Darker Grotesque, sans-serif',
              color: '#232323'
            }}
          >
            Contact
          </a>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden font-semibold text-sm uppercase tracking-wide"
          style={{ 
            fontFamily: 'Darker Grotesque, sans-serif',
            color: '#232323'
          }}
        >
          Menu
        </button>
      </div>
    </header>
  )
}

export default Header