'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Studio = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const accentLineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate accent line
      gsap.fromTo(accentLineRef.current, 
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      )

      // Animate title
      gsap.fromTo(titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )

      // Animate content paragraphs
      const paragraphs = contentRef.current?.querySelectorAll('p')
      if (paragraphs) {
        gsap.fromTo(paragraphs,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
            }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="studio"
      ref={sectionRef}
      className="py-section px-6 md:px-12 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky Title Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div 
                ref={accentLineRef}
                className="w-16 h-px bg-accent mb-8 origin-left"
              />
              <h2 
                ref={titleRef}
                className="font-darker-grotesque font-black text-display uppercase tracking-tight text-primary"
              >
                STUDIO
              </h2>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="lg:col-span-8 space-y-8">
            <p className="text-lg md:text-xl text-primary leading-relaxed">
              ADA STUDIO adalah studio arsitektur dan pembangunan profesional yang berlokasi 
              di Situbondo, Jawa Timur. Kami mengkhususkan diri dalam menciptakan ruang 
              yang tidak hanya indah secara visual, tetapi juga fungsional dan berkelanjutan.
            </p>
            
            <p className="text-base md:text-lg text-secondary leading-relaxed">
              Dengan pengalaman bertahun-tahun dalam industri arsitektur, kami memahami 
              bahwa setiap proyek memiliki keunikan tersendiri. Tim profesional kami 
              berkomitmen untuk menghadirkan solusi desain yang inovatif dan sesuai 
              dengan kebutuhan serta budget klien.
            </p>

            <p className="text-base md:text-lg text-tertiary leading-relaxed">
              Dari konsep awal hingga realisasi pembangunan, kami memastikan setiap 
              detail diperhatikan dengan seksama. Kepuasan klien adalah prioritas utama 
              kami dalam setiap proyek yang dikerjakan.
            </p>

            {/* Services Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              <div>
                <h3 className="font-darker-grotesque font-semibold text-lg uppercase tracking-wide text-accent mb-3">
                  DESAIN ARSITEKTUR
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Desain rumah tinggal, komersial, dan bangunan publik dengan 
                  pendekatan modern dan fungsional yang disesuaikan dengan iklim tropis.
                </p>
              </div>
              
              <div>
                <h3 className="font-darker-grotesque font-semibold text-lg uppercase tracking-wide text-accent mb-3">
                  JASA PEMBANGUNAN
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Layanan pembangunan lengkap dari pondasi hingga finishing, 
                  dengan pengawasan ketat untuk memastikan kualitas terbaik.
                </p>
              </div>

              <div>
                <h3 className="font-darker-grotesque font-semibold text-lg uppercase tracking-wide text-accent mb-3">
                  DESAIN INTERIOR
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Menciptakan interior yang harmonis dan nyaman, memadukan 
                  estetika dengan fungsi untuk kehidupan sehari-hari yang optimal.
                </p>
              </div>
              
              <div>
                <h3 className="font-darker-grotesque font-semibold text-lg uppercase tracking-wide text-accent mb-3">
                  KONSULTASI
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Konsultasi profesional untuk perencanaan, renovasi, dan 
                  optimalisasi ruang dengan solusi yang efektif dan efisien.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Studio