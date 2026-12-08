import React from 'react'
import { CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

const aboutHighlights = [
  {
    title: 'Student-Focused Teaching',
    detail: 'Interactive sessions paced so every learner feels comfortable asking questions.',
    icon: Compass,
  },
  {
    title: 'Conceptual Understanding',
    detail: 'Building strong fundamentals in every subject rather than rote memorization.',
    icon: Layers,
  },
  {
    title: 'Practical Computer Training',
    detail: 'Hands-on computer lab sessions so students master real digital tools by doing.',
    icon: Sparkles,
  },
  {
    title: 'Supportive Environment',
    detail: 'A disciplined yet welcoming classroom atmosphere where learners thrive.',
    icon: ShieldCheck,
  },
  {
    title: 'Academic & Skill Growth',
    detail: 'School coaching (Std 1st–12th) paired with career-ready computer education.',
    icon: CheckCircle2,
  },
]

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#0B1A30]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Real Classroom Photo Showcase */}
          <Reveal className="lg:col-span-5">
            <div className="relative pb-6 sm:pr-6">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-4 left-4 right-0 bottom-0 rounded-2xl border border-[#D4AF37]/45 pointer-events-none"
              />
              <div className="relative rounded-2xl bg-[#FAF9F6] p-2.5 border border-[#0B1A30]/10 shadow-[0_18px_40px_-15px_rgba(11,26,48,0.14)]">
                <div className="overflow-hidden rounded-xl aspect-[4/5] bg-[#0B1A30]">
                  <img
                    src={academyConfig.images.aboutPortrait}
                    alt="Students studying in our sunlit classroom at Vision Classes"
                    className="h-full w-full object-cover object-center scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs font-semibold text-[#0B1A30]">
                  <span>Dedicated Classrooms</span>
                  <span className="rounded-full border border-[#D4AF37]/50 bg-[#FFFFFF] px-3 py-0.5 text-[0.7rem] text-[#1E3A8A]">
                    Muthaval, Bhiwandi
                  </span>
                </div>
              </div>

              {/* Overlapping Secondary Real Photo */}
              <div className="hidden sm:block absolute -bottom-2 right-0 w-48 rounded-xl bg-[#FFFFFF] p-1.5 border border-[#D4AF37]/50 shadow-xl">
                <div className="overflow-hidden rounded-lg aspect-[4/3]">
                  <img
                    src={academyConfig.images.aboutSecondary}
                    alt="Students writing class notes attentively"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the Academy"
              title="About Vision Classes & Computer Academy"
              description="We combine Std 1st to 12th academic coaching with practical computer education under one trusted roof—helping students build clarity, confidence, and lasting capability."
            />

            <Reveal delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Whether a student is building early school fundamentals, preparing for Std 10th or
                12th board examinations across English, Semi-English, or Marathi mediums, or
                gaining practical skills in Basic Computers, MS-Office, Tally &amp; C++, Web
                Designing, or Typing—our faculty provides structured, step-by-step mentorship.
              </p>
            </Reveal>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {aboutHighlights.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Reveal
                    key={item.title}
                    delay={0.05 * idx}
                    className={`rounded-2xl bg-[#FAF9F6] border border-[#0B1A30]/10 p-4.5 transition-all duration-200 hover:border-[#D4AF37]/60 hover:shadow-md ${
                      idx === aboutHighlights.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1A30] text-[#D4AF37]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#0B1A30]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#475569]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
