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
      className="bg-[#FFFDF7] py-20 sm:py-24 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Academy Gallery & Flyers"
            pillColor="#34D399"
            title="Real Snapshots From Vision Classes."
            description="Browse authentic classroom moments, student batches, teaching sessions, and our official course flyers—click any card to view full size!"
          />
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mt-9 flex flex-wrap gap-2.5"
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
                className={`neo-btn rounded-full px-4 py-2 font-playful text-xs sm:text-sm font-semibold cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-[#FFD43B]'
                    : 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#FFF6CC]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* All 9 Uploaded Images Grid */}
        <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => {
            const isFlyer = photo.category === 'Course Flyers'
            return (
              <Reveal key={photo.id} delay={0.04 * (index % 3)}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="neo-card group relative block w-full overflow-hidden rounded-3xl bg-[#FFFFFF] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden border-b-2 border-[#0F172A] ${
                      isFlyer ? 'bg-[#FFF6CC]' : 'bg-[#0F172A]'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={`${photo.title} (${photo.category})`}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        isFlyer ? 'object-contain p-1.5' : 'object-cover object-center'
                      }`}
                      loading="lazy"
                    />
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0F172A] bg-[#FFD43B] text-[#0F172A] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-[2px_2px_0px_#0F172A]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="inline-block rounded-full border border-[#0F172A] bg-[#E0F2FE] px-2.5 py-0.5 font-playful text-[0.68rem] font-semibold uppercase tracking-wider text-[#0F172A]">
                      {photo.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#0F172A]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed font-medium text-[#0F172A]/75">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="neo-card relative max-w-4xl w-full overflow-hidden rounded-3xl bg-[#FFFFFF]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close gallery viewer"
              onClick={() => setSelectedIndex(null)}
              className="neo-btn absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD43B] text-[#0F172A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#0F172A]">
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
                    className="neo-btn absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0F172A] hover:bg-[#FFD43B] cursor-pointer"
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
                    className="neo-btn absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0F172A] hover:bg-[#FFD43B] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 bg-[#FFFDF7] border-t-2 border-[#0F172A]">
              <span className="inline-block rounded-full border border-[#0F172A] bg-[#FFD43B] px-3 py-0.5 font-playful text-xs font-semibold text-[#0F172A]">
                {selectedPhoto.category}
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold text-[#0F172A]">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0F172A]/75">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
