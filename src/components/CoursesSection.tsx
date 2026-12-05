import React, { useState } from 'react'
import {
  ArrowUpRight,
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
    <section id="courses" className="bg-[#FFFDF7] py-20 sm:py-24 border-b-2 border-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="academic-programs"
          className="scroll-mt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <SectionHeading
            eyebrow="Courses & Coaching Programs"
            pillColor="#FF6B8B"
            title="Pick Your Learning Track & Level Up."
            description="From Std 1st–12th school coaching across mediums to hands-on computer education—explore every verified program offered at Vision Classes."
          />

          {/* Tactile Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter courses by category"
            className="inline-flex flex-wrap gap-2 self-start lg:self-end"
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
                  className={`neo-btn rounded-full px-4 py-2 font-playful text-xs sm:text-sm font-semibold cursor-pointer ${
                    selected
                      ? 'bg-[#0F172A] text-[#FFD43B]'
                      : 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#FFF6CC]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Two Track Summary Pills */}
        <Reveal delay={0.04} className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="neo-card rounded-3xl bg-[#FFD43B] p-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#FFFFFF] text-[#0F172A]">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]/80">
                Track 01 • School &amp; Junior College
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold text-[#0F172A]">
                Coaching Classes (Std 1st – 12th)
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0F172A]/85">
                Std 1st to 10th (English / Semi / Marathi Medium) &amp; Std 11th &amp; 12th
                (Science / Commerce / Arts).
              </p>
            </div>
          </div>

          <div className="neo-card rounded-3xl bg-[#E0F2FE] p-6 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#FFFFFF] text-[#2563EB]">
              <Monitor className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-playful text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Track 02 • Air-Conditioned Computer Lab
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold text-[#0F172A]">
                Practical Computer Courses
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0F172A]/85">
                Basic Computer, MS-Office, Tally (ERP 9 with GST) &amp; C++, Web Designing, and
                Computer Typing.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Course Cards Grid */}
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCourses.map((course, index) => {
            const Icon = iconMap[course.iconName]
            const hasVerifiedSpecs = Boolean(course.duration || course.eligibility || course.fee)

            return (
              <Reveal
                key={course.id}
                delay={0.04 * (index % 3)}
                className="neo-card group flex flex-col overflow-hidden rounded-3xl bg-[#FFFFFF]"
              >
                {/* Card Top Image */}
                <div className="relative h-48 overflow-hidden border-b-2 border-[#0F172A] bg-[#FFF6CC]">
                  <img
                    src={course.image}
                    alt={`${course.title} at Vision Classes & Computer Academy`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: course.accentBg }}
                      className="inline-flex items-center rounded-full border-2 border-[#0F172A] px-3 py-1 font-playful text-xs font-semibold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]"
                    >
                      {course.badge}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0F172A] bg-[#FFFFFF] text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-playful text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                    {course.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#0F172A]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75">
                    {course.shortDescription}
                  </p>

                  {/* What Students Will Learn */}
                  <div className="mt-5 pt-4 border-t-2 border-dashed border-[#0F172A]/15">
                    <p className="font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                      What You Will Learn
                    </p>
                    <ul className="mt-3 space-y-2">
                      {course.whatYouLearn.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-[#0F172A]/85 font-medium"
                        >
                          <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-[#0F172A] bg-[#34D399]">
                            <Check className="h-3 w-3 text-[#0F172A]" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Details Box */}
                  <div className="mt-5 rounded-2xl border-2 border-[#0F172A]/15 bg-[#FFFDF7] p-3.5 text-xs">
                    {hasVerifiedSpecs ? (
                      <dl className="space-y-1.5">
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-[#0F172A]/70">Duration:</dt>
                          <dd className="text-right font-bold text-[#0F172A]">
                            {renderMetadataValue(course.duration)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-[#0F172A]/70">Eligibility:</dt>
                          <dd className="text-right font-bold text-[#0F172A]">
                            {renderMetadataValue(course.eligibility)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="font-semibold text-[#0F172A]/70">Fee:</dt>
                          <dd className="text-right font-bold text-[#0F172A]">
                            {renderMetadataValue(course.fee)}
                          </dd>
                        </div>
                      </dl>
                    ) : (
                      <p className="font-semibold text-[#0F172A]/80">
                        <span className="text-[#2563EB]">Duration, Eligibility &amp; Fee:</span>{' '}
                        Contact us for course details.
                      </p>
                    )}
                  </div>

                  {/* Card CTA */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onEnquireCourse(course.title)}
                      className="neo-btn w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD43B] px-4 py-2.5 font-playful text-sm font-semibold text-[#0F172A] hover:bg-[#34D399] cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
