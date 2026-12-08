import React, { useState } from 'react'
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  ClipboardCheck,
  Code2,
  Compass,
  HelpCircle,
  Keyboard,
  Laptop,
  Monitor,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { academyConfig, type CourseCategory, type CourseItem } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'
import { CurveTextureBackdrop } from './CurveTextures'

interface CoursesSectionProps {
  onEnquireCourse: (courseTitle: string) => void
}

const iconMap = {
  BookOpen,
  Compass,
  HelpCircle,
  ClipboardCheck,
  Monitor,
  Laptop,
  Terminal,
  Sparkles,
  Calculator,
  Code2,
  Keyboard,
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onEnquireCourse }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | CourseCategory>('All')

  const visibleCourses: CourseItem[] = [
    ...academyConfig.courses,
    ...(academyConfig.programsFlags.abacusOffered
      ? [academyConfig.additionalAbacusCourse]
      : []),
  ]

  const categories: ('All' | CourseCategory)[] = academyConfig.programsFlags.abacusOffered
    ? ['All', 'Academic Coaching', 'Computer Education', 'Additional Program']
    : ['All', 'Academic Coaching', 'Computer Education']

  const filteredCourses =
    activeCategory === 'All'
      ? visibleCourses
      : visibleCourses.filter((course) => course.category === activeCategory)

  const renderMetadataValue = (value: string | null) =>
    value ? value : 'Contact us for course details.'

  return (
    <section id="courses" className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-20">
      <CurveTextureBackdrop />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="academic-programs"
          className="scroll-mt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <SectionHeading
            eyebrow="Our Programs & Courses"
            title="Academic & Computer Education Tracks"
            description="From Std 1st–12th school coaching across mediums to practical computer education—explore every program offered at Vision Classes."
          />

          {/* Refined Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter courses by category"
            className="inline-flex flex-wrap gap-2 self-start lg:self-end rounded-full bg-[#FFFFFF] p-1.5 border border-[#0B1A30]/10 shadow-xs"
          >
            {categories.map((category) => {
              const selected = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#0B1A30] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:text-[#0B1A30] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Two Track Overview Banners */}
        <Reveal delay={0.04} className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#0B1A30] p-6 border border-[#D4AF37]/30 flex items-start gap-4 shadow-md">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#13294B] border border-[#D4AF37]/40 text-[#D4AF37]">
              <BookOpen className="h-5.5 w-5.5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                Track 01 • School &amp; Junior College
              </span>
              <h3 className="mt-1 font-serif-display text-xl font-bold text-[#FFFFFF]">
                Academic Coaching (Std 1st – 12th)
              </h3>
              <p className="mt-1.5 text-sm text-[#CBD5E1] leading-relaxed">
                Std 1st to 10th (English / Semi-English / Marathi Medium) &amp; Std 11th &amp; 12th
                (Science / Commerce / Arts).
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] p-6 border border-[#1E3A8A]/20 flex items-start gap-4 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#D4AF37]/50 text-[#1E3A8A]">
              <Monitor className="h-5.5 w-5.5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#1E3A8A]">
                Track 02 • Air-Conditioned Computer Lab
              </span>
              <h3 className="mt-1 font-serif-display text-xl font-bold text-[#0B1A30]">
                Practical Computer Courses
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                Basic Computer, MS-Office, Tally (ERP 9 with GST) &amp; C++, Web Designing, and
                Computer Typing.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Course Cards Grid (Design System Responsive Course Card) */}
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCourses.map((course, index) => {
            const Icon = iconMap[course.iconName]
            const hasVerifiedSpecs = Boolean(course.duration || course.eligibility || course.fee)

            return (
              <Reveal
                key={course.id}
                delay={0.04 * (index % 3)}
                className="editorial-card group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Card Top Image */}
                <div className="relative h-48 overflow-hidden bg-[#0B1A30]">
                  <img
                    src={course.image}
                    alt={`${course.title} at Vision Classes & Computer Academy`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A30]/55 via-transparent to-[#0B1A30]/20" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#D4AF37]/60 px-3 py-1 text-[0.7rem] font-semibold text-[#0B1A30] shadow-xs">
                      {course.badge}
                    </span>
                    <span className="flex h-8.5 w-8.5 items-center justify-center rounded-lg bg-[#0B1A30]/90 border border-[#D4AF37]/50 text-[#D4AF37]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#1E3A8A]">
                      {course.category}
                    </span>
                    <Bookmark className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#0B1A30] leading-snug">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {course.shortDescription}
                  </p>

                  {/* Curriculum Points */}
                  <div className="mt-5 pt-4 border-t border-[#0B1A30]/10">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                      Key Highlights
                    </p>
                    <ul className="mt-3 space-y-2">
                      {course.whatYouLearn.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-[#334155]"
                        >
                          <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#FAF9F6] border border-[#D4AF37]/60 text-[#1E3A8A]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Details Box */}
                  <div className="mt-5 rounded-xl border border-[#0B1A30]/10 bg-[#FAF9F6] p-3.5 text-xs">
                    {hasVerifiedSpecs ? (
                      <dl className="space-y-1.5">
                        <div className="flex justify-between gap-3">
                          <dt className="font-medium text-[#64748B]">Duration:</dt>
                          <dd className="text-right font-semibold text-[#0B1A30]">
                            {renderMetadataValue(course.duration)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-medium text-[#64748B]">Eligibility:</dt>
                          <dd className="text-right font-semibold text-[#0B1A30]">
                            {renderMetadataValue(course.eligibility)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-medium text-[#64748B]">Fee:</dt>
                          <dd className="text-right font-semibold text-[#0B1A30]">
                            {renderMetadataValue(course.fee)}
                          </dd>
                        </div>
                      </dl>
                    ) : (
                      <p className="text-[#475569]">
                        <span className="font-semibold text-[#0B1A30]">
                          Duration, Eligibility &amp; Fee:
                        </span>{' '}
                        Contact us for course details.
                      </p>
                    )}
                  </div>

                  {/* Card CTA */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onEnquireCourse(course.title)}
                      className="btn-navy w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
