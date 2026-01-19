'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import Image from 'next/image'

interface ImageZoomProps {
  src: string
  alt: string
  className?: string
}

const ImageZoom = ({ src, alt, className = '' }: ImageZoomProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseEnter = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1.5,
        duration: 0.5,
        ease: 'power2.out'
      })
      setIsZoomed(true)
    }
  }

  const handleMouseLeave = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      })
      setIsZoomed(false)
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed || !containerRef.current || !imageRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -100
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -100

    gsap.to(imageRef.current, {
      x: x,
      y: y,
      duration: 0.3,
      ease: 'power2.out'
    })

    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-zoom-in ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div ref={imageRef} className="w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      
      {/* Zoom indicator */}
      {isZoomed && (
        <div
          className="absolute w-4 h-4 border-2 border-white rounded-full pointer-events-none"
          style={{
            left: mousePosition.x - 8,
            top: mousePosition.y - 8,
            boxShadow: '0 0 0 1px rgba(0,0,0,0.3)'
          }}
        />
      )}
    </div>
  )
}

export default ImageZoom