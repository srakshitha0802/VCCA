import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { academyConfig, type GalleryPhoto } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

const GALLERY_CATEGORIES: ('All' | GalleryPhoto['category'])[] = [
  'All',
  'Classrooms',
  'Teaching Sessions',
  'Student Batches',
  'Course Flyers',
]

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryPhoto['category']>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filteredPhotos =
    activeCategory === 'All'
      ? academyConfig.gallery
      : academyConfig.gallery.filter((item) => item.category === activeCategory)

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filteredPhotos.length])

  const selectedPhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null

  return (
    <section
      id="gallery"
      className="bg-[#FAF9F6] py-20 sm:py-24 border-b border-[#0B1A30]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Life at Vision Classes"
            title="Our Gallery"
            description="Authentic classroom moments, student batches, teaching sessions, and official course flyers—select any item to view full size."
          />

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="inline-flex flex-wrap gap-2 self-start lg:self-end rounded-full bg-[#FAF9F6] p-1.5 border border-[#0B1A30]/10"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category)
                    setSelectedIndex(null)
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B1A30] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0B1A30] hover:bg-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* All 9 Uploaded Images Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => {
            const isFlyer = photo.category === 'Course Flyers'
            return (
              <Reveal key={photo.id} delay={0.04 * (index % 3)}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="editorial-card group relative block w-full overflow-hidden rounded-2xl text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden border-b border-[#0B1A30]/10 ${
                      isFlyer ? 'bg-[#FAF9F6]' : 'bg-[#0B1A30]'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={`${photo.title} (${photo.category})`}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        isFlyer ? 'object-contain p-2' : 'object-cover object-center'
                      }`}
                      loading="lazy"
                    />
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1A30]/90 border border-[#D4AF37]/60 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-full bg-[#FAF9F6] border border-[#D4AF37]/45 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      {photo.category}
                    </span>
                    <h3 className="mt-2.5 text-base sm:text-lg font-bold text-[#0B1A30]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1A30]/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#D4AF37]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close gallery viewer"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1A30] border border-[#D4AF37]/50 text-[#FFFFFF] hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#071222]">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="max-h-[72vh] w-full object-contain mx-auto"
              />
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/95 border border-[#0B1A30]/15 text-[#0B1A30] hover:bg-[#D4AF37] hover:text-[#0B1A30] transition-colors cursor-pointer shadow-md"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredPhotos.length,
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/95 border border-[#0B1A30]/15 text-[#0B1A30] hover:bg-[#D4AF37] hover:text-[#0B1A30] transition-colors cursor-pointer shadow-md"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 bg-[#FAF9F6] border-t border-[#0B1A30]/10">
              <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-[#FFFFFF] px-3 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                {selectedPhoto.category}
              </span>
              <h3 className="mt-2 font-serif-display text-xl font-bold text-[#0B1A30]">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#475569]">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
