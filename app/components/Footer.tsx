'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)
  const contactTitleRef = useRef<HTMLHeadingElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate contact title
      const title = contactTitleRef.current
      if (title) {
        const chars = title.textContent?.split('') || []
        title.innerHTML = chars.map(char => 
          char === ' ' ? '<span class="char">&nbsp;</span>' : `<span class="char">${char}</span>`
        ).join('')
        
        const charElements = title.querySelectorAll('.char')
        
        gsap.fromTo(charElements,
          { y: '100%' },
          {
            y: '0%',
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.02,
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 80%',
            }
          }
        )
      }

      // Animate email
      gsap.fromTo(emailRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 0.3,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
          }
        }
      )

      // Animate info sections
      const infoSections = infoRef.current?.children
      if (infoSections) {
        gsap.fromTo(infoSections,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            delay: 0.5,
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 90%',
            }
          }
        )
      }
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer 
      id="contact"
      ref={footerRef}
      className="py-section px-6 md:px-12 bg-background border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        {/* Contact Section */}
        <div className="text-center mb-20">
          <h2 
            ref={contactTitleRef}
            className="font-darker-grotesque font-black text-hero uppercase tracking-tighter text-primary text-reveal mb-8"
          >
            MARI BERKOLABORASI
          </h2>
          
          <a 
            ref={emailRef}
            href="mailto:hello@adastudio.com"
            className="font-darker-grotesque font-semibold text-2xl md:text-4xl uppercase tracking-wide text-accent hover:text-primary transition-smooth"
          >
            hello@adastudio.com
          </a>
        </div>

        {/* Info Grid */}
        <div 
          ref={infoRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-16"
        >
          {/* Address */}
          <div>
            <h3 className="font-darker-grotesque font-semibold text-sm uppercase tracking-wide text-accent mb-4">
              ALAMAT STUDIO
            </h3>
            <address className="text-secondary not-italic leading-relaxed">
              Perum. Green View Residence<br />
              Blok Mawar 19<br />
              Situbondo, Jawa Timur<br />
              Indonesia 68300
            </address>
          </div>

          {/* Phone & Social */}
          <div>
            <h3 className="font-darker-grotesque font-semibold text-sm uppercase tracking-wide text-accent mb-4">
              HUBUNGI KAMI
            </h3>
            <div className="space-y-2 text-secondary">
              <p>+62 xxx-xxxx-xxxx</p>
              <div className="space-y-1">
                <a 
                  href="https://www.instagram.com/adastudio_/?hl=en" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-accent transition-smooth"
                >
                  Instagram
                </a>
                <a 
                  href="https://www.tiktok.com/@adastudio_arch" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-accent transition-smooth"
                >
                  TikTok
                </a>
                <a 
                  href="https://wa.me/62xxxxxxxxxx" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-accent transition-smooth"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-darker-grotesque font-semibold text-sm uppercase tracking-wide text-accent mb-4">
              LAYANAN KAMI
            </h3>
            <div className="space-y-1 text-secondary">
              <p>Desain Arsitektur</p>
              <p>Desain Interior</p>
              <p>Jasa Pembangunan</p>
              <p>Renovasi Rumah</p>
              <p>Konsultasi Arsitektur</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-tertiary">
          <p>© 2024 ADA STUDIO. Semua hak cipta dilindungi.</p>
          <p className="mt-4 md:mt-0">
            Jasa Arsitek Profesional Situbondo - Where design meets craftsmanship ✨
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer