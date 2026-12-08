import React from 'react'
import { ArrowRight } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'
import { CurveTextureBackdrop } from './CurveTextures'

const LEARNING_JOURNEY = [
  { step: '01', label: 'Conceptual Learning' },
  { step: '02', label: 'Hands-on Practical Training' },
  { step: '03', label: 'Regular Assessments' },
  { step: '04', label: 'Academic & Skill Growth' },
]

export const LearningExperienceSection: React.FC = () => {
  return (
    <section
      id="learning-experience"
      className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-20"
    >
      <CurveTextureBackdrop />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside Our Classrooms"
          title="Our Learning Experience"
          description="Take a look inside our Muthaval campus—structured whiteboard instruction, attentive small batches, and focused daily practice."
        />

        {/* Step-by-Step Journey Bar */}
        <Reveal delay={0.04} className="mt-9">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B1A30]/10 p-4 sm:p-5 shadow-xs">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {LEARNING_JOURNEY.map((stage, index) => (
                <div
                  key={stage.step}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF9F6] border border-[#D4AF37]/35 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        index === 0
                          ? 'bg-[#1E3A8A] text-[#FFFFFF]'
                          : 'bg-[#0B1A30] text-[#D4AF37]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#0B1A30]">
                      {stage.label}
                    </span>
                  </div>
                  {index < LEARNING_JOURNEY.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block h-4 w-4 text-[#D4AF37] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Real Classroom Bento Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {academyConfig.learningExperience.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={0.05 * idx}
              className={`editorial-card group relative overflow-hidden rounded-2xl p-2.5 ${item.span} flex flex-col`}
            >
              <div
                className={`relative overflow-hidden rounded-xl bg-[#0B1A30] ${
                  idx === 0 ? 'min-h-[290px] lg:flex-1' : 'h-60'
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.subtitle}`}
                  className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                    idx === 0 ? 'scale-[1.04]' : ''
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A30]/45 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-[#0B1A30]/90 backdrop-blur-sm border border-[#D4AF37]/50 px-3 py-1 text-[0.7rem] font-semibold text-[#F3E8C8]">
                  {item.subtitle}
                </span>
              </div>

              <div className="px-2.5 pt-4 pb-2">
                <h3 className="text-lg font-bold text-[#0B1A30]">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
