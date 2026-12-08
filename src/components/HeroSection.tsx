import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Award, BookOpen, Laptop, MapPin, PhoneCall } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'

interface HeroSectionProps {
  onExploreCourses: () => void
  onEnquireAdmission: () => void
}

const TRUST_HIGHLIGHTS = [
  { label: 'Std 1st – 10th Coaching', detail: 'Eng / Semi / Marathi Medium' },
  { label: 'Std 11th & 12th Streams', detail: 'Science • Commerce • Arts' },
  { label: 'Air-Conditioned Computer Lab', detail: 'Basic, MS-Office, Tally, Web & Typing' },
  { label: 'ETH COMPLIT Joint Program', detail: 'Tally ERP 9 (GST) & C++' },
]

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCourses,
  onEnquireAdmission,
}) => {
  const prefersReduced = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden bg-[#FAF9F6] bg-subtle-grid">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1A30] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <span>Muthaval, Bhiwandi • Academic &amp; IT Skills</span>
            </div>

            <h1 className="mt-6 font-serif-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-[#0B1A30]">
              Empowering Futures.{' '}
              <span className="text-[#1E3A8A]">Academic Coaching</span> &amp;{' '}
              <span className="relative inline-block">
                <span>IT Skills.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/30"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#475569]">
              {academyConfig.brand.heroSupportingText}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCourses}
                className="btn-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold cursor-pointer"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onEnquireAdmission}
                className="btn-secondary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </button>
            </div>

            {/* Verified Location & Helpline */}
            <div className="mt-10 pt-7 border-t border-[#0B1A30]/10 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#D4AF37]/40 text-[#0B1A30] shadow-xs">
                  <MapPin className="h-4.5 w-4.5 text-[#D4AF37]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#64748B]">
                    Campus Location
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0B1A30]">
                    Near Jai Malhar Office, Muthaval
                  </p>
                </div>
              </div>

              <a
                href={academyConfig.contact.phoneHref}
                className="flex items-center gap-3 group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1A30] border border-[#D4AF37]/50 text-[#D4AF37] shadow-xs group-hover:bg-[#1E3A8A] transition-colors">
                  <PhoneCall className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#64748B]">
                    Admissions Helpline
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B1A30] group-hover:text-[#1E3A8A] transition-colors">
                    {academyConfig.contact.phoneDisplay}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Architectural Framed Photo Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Delicate architectural Champagne Gold frame behind photos (signature motif) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-4 bottom-8 left-8 rounded-2xl border border-[#D4AF37]/45 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-6 -left-4 -bottom-4 right-10 rounded-2xl border border-[#0B1A30]/12 pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-12 gap-4">
              {/* Primary Classroom Whiteboard Photograph */}
              <div className="col-span-12 rounded-2xl bg-[#FFFFFF] p-2.5 border border-[#0B1A30]/10 shadow-[0_18px_40px_-15px_rgba(11,26,48,0.16)]">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#0B1A30]">
                  <img
                    src={academyConfig.images.heroMain}
                    alt="Faculty guiding students at the whiteboard in Vision Classes & Computer Academy"
                    className="h-full w-full object-cover object-center scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A30]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1A30]/90 backdrop-blur-sm border border-[#D4AF37]/45 px-3.5 py-1 text-xs font-semibold text-[#FFFFFF]">
                      <Award className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Interactive Whiteboard Instruction</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Left Real Classroom Practice */}
              <div className="col-span-6 rounded-2xl bg-[#FFFFFF] p-2 border border-[#0B1A30]/10 shadow-[0_12px_28px_-12px_rgba(11,26,48,0.12)]">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[#0B1A30]">
                  <img
                    src={academyConfig.images.heroTopCard}
                    alt="Students practicing daily classwork in Vision Classes"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-2.5 px-1.5 pb-1 flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0B1A30]">
                    Std 1st – 12th Coaching
                  </span>
                  <BookOpen className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                </div>
              </div>

              {/* Bottom Right Group Session & Computer Courses */}
              <div className="col-span-6 rounded-2xl bg-[#FFFFFF] p-2 border border-[#0B1A30]/10 shadow-[0_12px_28px_-12px_rgba(11,26,48,0.12)]">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[#0B1A30]">
                  <img
                    src={academyConfig.images.heroBottomCard}
                    alt="Attentive student batch learning together at Vision Classes"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-2.5 px-1.5 pb-1 flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0B1A30]">
                    AC Computer Lab
                  </span>
                  <Laptop className="h-3.5 w-3.5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Refined Deep Navy Institutional Highlights Strip */}
      <div className="bg-[#0B1A30] border-y border-[#D4AF37]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#D4AF37]/20">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#E2E8F0]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
