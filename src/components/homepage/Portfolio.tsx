/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Masonry from 'react-masonry-css'
import Image from 'next/image'
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react'

interface PortfolioProps {
  block: {
    sectionTitle: string
    sectionParagraph: string
    projects: Array<{
      id: number
      image: {
        url: string
        alt: string
      }
      category: string
      title: string
    }>
  }
}

export default function Portfolio({ block }: PortfolioProps) {
  const filteredProjects = block.projects
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const breakpointColumnsObj = {
    default: 2,
    1100: 3,
    768: 2,
    500: 2,
  }

  const openLightbox = useCallback((index: number) => setActiveIndex(index), [])
  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current
      return (current - 1 + filteredProjects.length) % filteredProjects.length
    })
  }, [filteredProjects.length])

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current
      return (current + 1) % filteredProjects.length
    })
  }, [filteredProjects.length])

  // Keyboard support: Escape closes, arrow keys navigate
  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    // Lock background scroll while the lightbox is open
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [activeIndex, closeLightbox, showPrev, showNext])

  const activeProject = activeIndex !== null ? filteredProjects[activeIndex] : null

  return (
    <section
      className="bg-black px-4 sm:px-6 md:px-12 lg:px-8 2xl:px-16 py-14 sm:py-16 md:py-20 text-white border-t border-zinc-800"
      id="portfolio"
    >
      <div className="max-w-7xl 2xl:max-w-full mx-auto">
        {/* Header */}
        <div
          className="flex md:justify-center items-center gap-1 mb-4 sm:mb-6 text-xs sm:text-sm tracking-wider text-gray-400"
          style={{ animation: 'slideIn 0.5s ease-out' }}
        >
          <span>05</span>
          <span className="text-zinc-600">{'//'}</span>
          <span className="font-medium">PORTFOLIO</span>
        </div>

        {/* Title */}
        <div className="mb-8 sm:mb-10 md:mb-12 flex flex-col justify-center items-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-3 sm:mb-4">
            Our Creative Portfolio
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl px-2">
            A look at recent shoots, picked to show the range of moods and styles we work in.
          </p>
        </div>

        {/* Masonry Grid */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex -ml-3 sm:-ml-4 md:-ml-6 w-auto"
          columnClassName="masonry-column pl-3 sm:pl-4 md:pl-6 [&>div]:mb-3 [&>div]:sm:mb-4 [&>div]:md:mb-6"
        >
          {filteredProjects.map((project: any, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`View larger image: ${project.title}`}
              className="relative group overflow-hidden rounded-lg sm:rounded-xl cursor-pointer bg-zinc-900 block w-full text-left"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
              }}
            >
              <Image
                src={project.image.url}
                alt={project.image.alt}
                width={800}
                height={600}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient overlay: always visible so text is readable on mobile (no hover needed),
                  intensifies slightly on hover for desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category Badge */}
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-black/60 backdrop-blur-md border border-zinc-700/50 rounded-full text-[11px] sm:text-xs font-medium text-white flex items-center gap-1.5 sm:gap-2 max-w-[calc(100%-1rem)]">
                <Camera className="w-3 h-3 shrink-0" />
                <span className="truncate">{project.category}</span>
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 transition-all duration-500">
                <h3 className="text-sm sm:text-base md:text-lg font-semibold leading-snug">
                  {project.title}
                </h3>
              </div>
            </button>
          ))}
        </Masonry>
      </div>

      {/* Lightbox */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-black/60 border border-zinc-700/50 text-white hover:bg-black/80 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous button */}
          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous image"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 border border-zinc-700/50 text-white hover:bg-black/80 transition-colors z-10"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Next button */}
          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next image"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 border border-zinc-700/50 text-white hover:bg-black/80 transition-colors z-10"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}

          {/* Image + caption, click does not bubble to close */}
          <div
            className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[80vh] flex items-center justify-center">
              <Image
                src={activeProject.image.url}
                alt={activeProject.image.alt}
                width={1600}
                height={1200}
                sizes="100vw"
                className="w-auto h-auto max-w-full max-h-[80vh] object-contain rounded-lg"
                priority
              />
            </div>

            <div className="mt-4 flex items-center gap-3 text-center">
              <span className="px-3 py-1.5 bg-black/60 border border-zinc-700/50 rounded-full text-xs font-medium text-white flex items-center gap-2">
                <Camera className="w-3 h-3" />
                {activeProject.category}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                {activeProject.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
