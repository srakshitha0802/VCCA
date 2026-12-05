import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Laptop, MapPin, PhoneCall, Sparkles, Star } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'

interface HeroSectionProps {
  onExploreCourses: () => void
  onEnquireAdmission: () => void
}

const MARQUEE_ITEMS = [
  'Std 1st to 10th (English / Semi / Marathi)',
  'Std 11th & 12th (Sci / Com / Arts)',
  'Basic Computer Course',
  'MS-Office',
  'Tally ERP 9 with GST & C++',
  'Web Designing',
  'Computer Typing',
  'AC Computer Lab',
]

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCourses,
  onEnquireAdmission,
}) => {
  const prefersReduced = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden bg-[#FFFDF7] bg-dots">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Expressive Gen-Z Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-[#0F172A] bg-[#C4B5FD] px-4 py-1.5 font-playful text-xs sm:text-sm font-semibold text-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
              <Sparkles className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
              <span>Muthaval, Bhiwandi • Std 1st–12th &amp; Computer Lab</span>
            </div>

            <h1 className="mt-7 font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold leading-[1.06] tracking-tight text-[#0F172A]">
              Building Knowledge.{' '}
              <span className="relative inline-block">
                <span className="relative z-10 px-1">Developing Skills.</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 h-4 sm:h-5 -rotate-1 rounded-sm bg-[#FFD43B]"
                />
              </span>{' '}
              Shaping Futures.
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#0F172A]/80 font-medium">
              {academyConfig.brand.heroSupportingText}
            </p>

            {/* Bouncy Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCourses}
                className="neo-btn inline-flex items-center gap-2.5 rounded-full bg-[#FFD43B] px-7 py-3.5 font-playful text-base font-semibold text-[#0F172A] hover:bg-[#34D399] cursor-pointer"
              >
                <span>Explore Our Courses</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={onEnquireAdmission}
                className="neo-btn inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] px-7 py-3.5 font-playful text-base font-semibold text-[#0F172A] hover:bg-[#E0F2FE] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </button>
            </div>

            {/* Verified Info Pills */}
            <div className="mt-10 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#0F172A] bg-[#FFFFFF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
                <MapPin className="h-4 w-4 text-[#FF6B8B] shrink-0" aria-hidden="true" />
                <span>Near Jai Malhar Office, Muthaval</span>
              </div>

              <a
                href={academyConfig.contact.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#0F172A] bg-[#E0F2FE] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:bg-[#FFD43B] transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span>{academyConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Bento Real-Photo Collage */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Playful Floating Sticker Top-Left */}
            <div className="hidden sm:inline-flex items-center gap-1.5 absolute -top-4 -left-3 z-20 -rotate-3 rounded-full border-2 border-[#0F172A] bg-[#34D399] px-3.5 py-1.5 font-playful text-xs font-semibold text-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
              <Star className="h-3.5 w-3.5 fill-[#0F172A]" aria-hidden="true" />
              <span>Real Classroom Vibes</span>
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Main Teacher + Whiteboard Photo */}
              <div className="col-span-12 neo-card overflow-hidden rounded-3xl bg-[#FFFFFF] p-2.5">
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#0F172A]">
                  <img
                    src={academyConfig.images.heroMain}
                    alt="Teacher guiding students at the whiteboard in Vision Classes & Computer Academy"
                    className="h-full w-full object-cover object-center scale-[1.06]"
                  />
                  <div className="absolute bottom-3 left-3 rounded-full border-2 border-[#0F172A] bg-[#FFD43B] px-3 py-1 font-playful text-xs font-semibold text-[#0F172A]">
                    Interactive Whiteboard Classes
                  </div>
                </div>
              </div>

              {/* Bottom Left Photo */}
              <div className="col-span-6 neo-card overflow-hidden rounded-3xl bg-[#FFFFFF] p-2">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#0F172A]">
                  <img
                    src={academyConfig.images.heroTopCard}
                    alt="Young students practicing in notebooks at Vision Classes"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="mt-2 px-1.5 pb-1 font-playful text-xs font-semibold text-[#0F172A]">
                  Std 1st–10th &amp; 11th–12th
                </p>
              </div>

              {/* Bottom Right Photo + AC Lab Card */}
              <div className="col-span-6 neo-card overflow-hidden rounded-3xl bg-[#E0F2FE] p-2 flex flex-col justify-between">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#0F172A]">
                  <img
                    src={academyConfig.images.heroBottomCard}
                    alt="Students learning attentively in group session"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-2 px-1.5 pb-1 flex items-center justify-between gap-1">
                  <span className="font-playful text-xs font-semibold text-[#0F172A]">
                    Computer Courses
                  </span>
                  <Laptop className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gen-Z Marquee Ticker Strip */}
      <div className="overflow-hidden border-y-2 border-[#0F172A] bg-[#FFD43B] py-3">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-3 font-playful text-sm font-semibold text-[#0F172A] whitespace-nowrap"
            >
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
