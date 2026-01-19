'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Image from 'next/image'

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text animation setup
      const title = titleRef.current
      if (title) {
        const chars = title.textContent?.split('') || []
        title.innerHTML = chars.map(char => 
          char === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${char}</span>`
        ).join('')
        
        const charElements = title.querySelectorAll('.char')
        
        // Initial state
        gsap.set(charElements, { y: '100%' })
        gsap.set([subtitleRef.current, taglineRef.current], { y: 30, opacity: 0 })
        gsap.set(imageRef.current, { scale: 1.1, opacity: 0 })

        // Create timeline
        const tl = gsap.timeline({ delay: 0.8 })
        
        tl.to(charElements, {
          y: '0%',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.02
        })
        .to(subtitleRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out'
        }, '-=0.6')
        .to(taglineRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out'
        }, '-=0.4')
        .to(imageRef.current, {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out'
        }, '-=0.8')
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#fafafa' }}
    >
      {/* Background Hero Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/Hero.webp"
          alt="ADA Studio - Jasa Arsitek Situbondo"
          fill
          className="object-cover opacity-20"
          priority
          sizes="100vw"
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(172, 140, 102, 0.1) 0%, rgba(35, 35, 35, 0.05) 100%)'
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6 md:px-12 max-w-6xl mx-auto">
        <h1 
          ref={titleRef}
          className="font-black uppercase tracking-tighter mb-6 overflow-hidden"
          style={{ 
            fontFamily: 'Darker Grotesque, sans-serif',
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            lineHeight: '0.9',
            letterSpacing: '-0.02em',
            color: '#232323'
          }}
        >
          ADA STUDIO
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl font-semibold mb-4"
          style={{ 
            fontFamily: 'Darker Grotesque, sans-serif',
            color: '#ac8c66'
          }}
        >
          Architect Designing spaces, defining lives.
        </p>

        <p 
          ref={taglineRef}
          className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8"
          style={{ 
            fontFamily: 'DM Sans, sans-serif',
            color: '#232323'
          }}
        >
          Architectural & build studio | Situbondo<br />
          <span style={{ color: '#ac8c66' }}>Where design meets craftsmanship ✨</span>
        </p>

        {/* Location */}
        <div className="text-sm md:text-base" style={{ color: '#959595' }}>
          <p>Perum. Green View Residence, blok Mawar 19, Situbondo</p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
          <div 
            className="w-px h-16 animate-pulse"
            style={{ backgroundColor: '#ac8c66', opacity: 0.6 }}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero