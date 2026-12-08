import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Award, BookOpen, Laptop, MapPin, PhoneCall, Sparkles } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { CurveDivider } from './CurveTextures'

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
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Smooth scroll-linked parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1])
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 34])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 16])

  return (
    <section ref={heroRef} id="home" className="relative overflow-hidden bg-[#FAF9F6]">
      {/* AI-Generated Luxury Abstract Silk & Gold Contour Background with Scroll Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="./images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-95"
        />
        {/* Clean Warm Ivory readability wash so left typography stays crisp while right silk curves shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/80 via-[#FAF9F6]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/20 via-transparent to-[#FAF9F6]/60" />
      </motion.div>

      {/* Delicate Ambient Curve Texture Filigree */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        <path
          d="M-60 580C220 430 560 660 920 470C1170 338 1340 240 1500 280"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="1.4"
        />
        <path
          d="M-60 640C260 500 600 700 980 520C1220 406 1360 320 1500 350"
          stroke="#1E3A8A"
          strokeOpacity="0.1"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            style={prefersReduced ? undefined : { y: textY }}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#FFFFFF]/90 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1A30] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Muthaval, Bhiwandi • Academic &amp; IT Excellence</span>
            </div>

            <h1 className="mt-6 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.09] tracking-tight text-[#0B1A30]">
              Empowering Futures.{' '}
              <span className="text-[#1E3A8A]">Academic Coaching</span> &amp;{' '}
              <span className="relative inline-block">
                <span>IT Skills.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-[#D4AF37] via-[#D4AF37] to-[#D4AF37]/25"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#334155]">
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
            <div className="mt-10 pt-7 border-t border-[#0B1A30]/12 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#D4AF37]/50 text-[#0B1A30] shadow-xs">
                  <MapPin className="h-4.5 w-4.5 text-[#D4AF37]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[#64748B]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1A30] border border-[#D4AF37]/60 text-[#D4AF37] shadow-xs group-hover:bg-[#1E3A8A] transition-colors">
                  <PhoneCall className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-wider text-[#64748B]">
                    Admissions Helpline
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#0B1A30] group-hover:text-[#1E3A8A] transition-colors">
                    {academyConfig.contact.phoneDisplay}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Architectural Framed Photo Composition with Scroll Parallax */}
          <motion.div
            style={prefersReduced ? undefined : { y: collageY }}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Delicate architectural Champagne Gold frame behind photos */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-4 bottom-8 left-8 rounded-3xl border border-[#D4AF37]/50 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-6 -left-4 -bottom-4 right-10 rounded-3xl border border-[#0B1A30]/12 pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-12 gap-4">
              {/* Primary Classroom Whiteboard Photograph */}
              <div className="col-span-12 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm p-2.5 border border-[#0B1A30]/10 shadow-[0_22px_50px_-15px_rgba(11,26,48,0.18)]">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#0B1A30]">
                  <img
                    src={academyConfig.images.heroMain}
                    alt="Faculty guiding students at the whiteboard in Vision Classes & Computer Academy"
                    className="h-full w-full object-cover object-center scale-[1.03] transition-transform duration-700 hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A30]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1A30]/90 backdrop-blur-sm border border-[#D4AF37]/55 px-3.5 py-1 text-xs font-semibold text-[#FFFFFF]">
                      <Award className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Interactive Whiteboard Instruction</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Left Real Classroom Practice */}
              <div className="col-span-6 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm p-2 border border-[#0B1A30]/10 shadow-[0_14px_30px_-12px_rgba(11,26,48,0.13)] transition-transform duration-300 hover:-translate-y-1">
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
              <div className="col-span-6 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm p-2 border border-[#0B1A30]/10 shadow-[0_14px_30px_-12px_rgba(11,26,48,0.13)] transition-transform duration-300 hover:-translate-y-1">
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

      {/* Sweeping Architectural Curve Transition into Deep Navy Highlights */}
      <CurveDivider
        topColor="transparent"
        bottomColor="#0B1A30"
        variant="sweep"
        goldAccent={true}
        className="relative z-10 -mt-2"
      />

      {/* Refined Deep Navy Institutional Highlights Strip */}
      <div className="relative z-10 bg-[#0B1A30]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#D4AF37]/25">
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

        {/* Gentle Curve into About Section */}
        <CurveDivider
          topColor="#0B1A30"
          bottomColor="#FFFFFF"
          variant="gentle"
          goldAccent={true}
        />
      </div>
    </section>
  )
}
