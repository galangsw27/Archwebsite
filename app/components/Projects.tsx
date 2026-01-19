'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import ImageZoom from './ImageZoom'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'RUMAH MINIMALIS MODERN',
    location: 'SITUBONDO, JAWA TIMUR',
    year: '2025',
    category: 'RESIDENTIAL',
    image: '/assets/project1.webp',
    description: 'Desain rumah minimalis modern dengan konsep open space dan pencahayaan alami yang optimal.'
  },
  {
    id: 2,
    title: 'REHAB DAPUR DAN TAMAN BELAKANG',
    location: 'SITUBONDO, JAWA TIMUR',
    year: '2025',
    category: 'RESIDENTIAL',
    image: '/assets/project2.webp',
    description: 'Villa dengan desain tropis contemporary yang memadukan unsur alam dan modernitas.'
  },
  {
    id: 3,
    title: 'GEDUNG PERPUSTAKAAN',
    location: 'SITUBONDO, JAWA TIMUR',
    year: '2025',
    category: 'COMMERCIAL',
    image: '/assets/project3.webp',
    description: 'Desain kantor modern dengan konsep workspace yang produktif dan nyaman.'
  },
  {
    id: 4,
    title: 'RUMAH KELUARGA MODERN',
    location: 'SAMARINDA',
    year: '2023',
    category: 'RESIDENTIAL',
    image: '/assets/project4.webp',
    description: 'Rumah keluarga dengan desain fungsional yang mengutamakan kenyamanan dan privasi.'
  },
  {
    id: 5,
    title: 'RENOVASI RUMAH LAMA',
    location: 'PONOROGO, JAWA TIMUR',
    year: '2023',
    category: 'RENOVATION',
    image: '/assets/project5.webp',
    description: 'Transformasi rumah lama menjadi hunian modern dengan tetap mempertahankan karakter asli.'
  },
  {
    id: 6,
    title: 'DESAIN INTERIOR CAFE',
    location: 'SITUBONDO, JAWA TIMUR',
    year: '2024',
    category: 'INTERIOR',
    image: '/assets/project6.webp',
    description: 'Interior cafe dengan konsep industrial modern yang menciptakan suasana hangat dan nyaman.'
  }
]

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const lightboxImageRef = useRef<HTMLDivElement>(null)
  const lightboxContentRef = useRef<HTMLDivElement>(null)
  
  const [cursorText, setCursorText] = useState('')
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      // Animate project cards
      const cards = gridRef.current?.querySelectorAll('.project-card')
      if (cards) {
        gsap.fromTo(cards,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
            }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: 'power2.out'
        })
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleProjectHover = (title: string) => {
    setCursorText('VIEW')
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }
  }

  const handleProjectLeave = () => {
    setCursorText('')
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        scale: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
    }
  }

  const openLightbox = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setIsLightboxOpen(true)
    
    // Disable body scroll
    document.body.style.overflow = 'hidden'
    
    // Animate lightbox open
    gsap.set(lightboxRef.current, { display: 'flex' })
    gsap.fromTo(lightboxRef.current, 
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 0.3,
        ease: 'power2.out'
      }
    )
    
    // Animate image
    gsap.fromTo(lightboxImageRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.1
      }
    )
    
    // Animate content
    gsap.fromTo(lightboxContentRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
        delay: 0.2
      }
    )
  }

  const closeLightbox = () => {
    // Animate lightbox close
    gsap.to(lightboxRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => {
        setIsLightboxOpen(false)
        setSelectedProject(null)
        gsap.set(lightboxRef.current, { display: 'none' })
        // Re-enable body scroll
        document.body.style.overflow = 'unset'
      }
    })
  }

  // Close lightbox on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLightboxOpen) {
        closeLightbox()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isLightboxOpen])

  return (
    <>
      <section 
        id="projects"
        ref={sectionRef}
        className="py-section px-6 md:px-12 bg-background cursor-project"
      >
        {/* Custom Cursor */}
        <div 
          ref={cursorRef}
          className="project-cursor"
        >
          {cursorText}
        </div>

        <div className="max-w-7xl mx-auto">
          <h2 
            ref={titleRef}
            className="font-darker-grotesque font-black text-display uppercase tracking-tight text-primary mb-16 text-center"
          >
            SELECTED PROJECTS
          </h2>

          <div 
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card group cursor-none"
                onMouseEnter={() => handleProjectHover(project.title)}
                onMouseLeave={handleProjectLeave}
                onClick={() => openLightbox(project)}
              >
                <div className="relative overflow-hidden bg-border aspect-[3/4] mb-6">
                  <Image
                    src={project.image}
                    alt={`${project.title} - ADA Studio Situbondo`}
                    fill
                    className="object-cover image-hover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-smooth" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-darker-grotesque font-semibold text-lg uppercase tracking-wide text-primary">
                    {project.title}
                  </h3>
                  <p className="text-sm text-secondary">
                    {project.location} • {project.year}
                  </p>
                  <p className="text-xs text-accent uppercase tracking-wider font-medium">
                    {project.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div
        ref={lightboxRef}
        className="lightbox-overlay fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm hidden items-center justify-center p-4"
        onClick={closeLightbox}
      >
        <div className="lightbox-content relative max-w-6xl w-full max-h-[90vh] grid grid-cols-1 lg:grid-cols-2 gap-8 bg-background rounded-lg overflow-hidden">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="lightbox-close absolute top-4 right-4 z-10 w-10 h-10 bg-primary/80 hover:bg-primary text-background rounded-full flex items-center justify-center transition-colors"
            style={{ fontFamily: 'Darker Grotesque, sans-serif' }}
          >
            ×
          </button>

          {/* Image */}
          <div 
            ref={lightboxImageRef}
            className="relative aspect-[4/3] lg:aspect-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject && (
              <ImageZoom
                src={selectedProject.image}
                alt={`${selectedProject.title} - ADA Studio Situbondo`}
                className="w-full h-full"
              />
            )}
          </div>

          {/* Content */}
          <div 
            ref={lightboxContentRef}
            className="p-8 flex flex-col justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject && (
              <>
                <div className="mb-4">
                  <span 
                    className="text-xs uppercase tracking-wider font-medium"
                    style={{ color: '#ac8c66' }}
                  >
                    {selectedProject.category}
                  </span>
                </div>
                
                <h3 
                  className="font-black text-2xl md:text-3xl uppercase tracking-tight mb-4"
                  style={{ 
                    fontFamily: 'Darker Grotesque, sans-serif',
                    color: '#232323'
                  }}
                >
                  {selectedProject.title}
                </h3>
                
                <p 
                  className="text-sm mb-6"
                  style={{ color: '#959595' }}
                >
                  {selectedProject.location} • {selectedProject.year}
                </p>
                
                <p 
                  className="text-base leading-relaxed mb-8"
                  style={{ 
                    fontFamily: 'DM Sans, sans-serif',
                    color: '#232323'
                  }}
                >
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-4">
                  <button 
                    className="lightbox-button px-6 py-3 border-2 hover:bg-primary hover:text-background transition-colors"
                    style={{ 
                      borderColor: '#232323',
                      color: '#232323',
                      fontFamily: 'Darker Grotesque, sans-serif',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    Lihat Detail
                  </button>
                  
                  <button 
                    className="lightbox-button px-6 py-3 border-2 hover:bg-accent hover:text-background transition-colors"
                    style={{ 
                      borderColor: '#ac8c66',
                      color: '#ac8c66',
                      fontFamily: 'Darker Grotesque, sans-serif',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    Konsultasi
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Projects