import React from 'react'
import { CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

const aboutHighlights = [
  {
    title: 'Student-Focused Teaching',
    detail: 'Interactive sessions paced so every learner feels comfortable asking questions.',
    icon: Compass,
    tint: '#FFD43B',
  },
  {
    title: 'Conceptual Understanding',
    detail: 'Building strong fundamentals in every subject instead of last-minute mugging.',
    icon: Layers,
    tint: '#C4B5FD',
  },
  {
    title: 'Practical Learning',
    detail: 'Hands-on computer lab time so kids & teens learn real digital tools by doing.',
    icon: Sparkles,
    tint: '#34D399',
  },
  {
    title: 'Supportive Environment',
    detail: 'A bright, welcoming classroom vibe where students actually enjoy showing up.',
    icon: ShieldCheck,
    tint: '#FF6B8B',
  },
  {
    title: 'Skill Development',
    detail: 'School academics (Std 1st–12th) paired with future-ready computer courses.',
    icon: CheckCircle2,
    tint: '#E0F2FE',
  },
]

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[#FFF6CC]/55 py-20 sm:py-24 border-b-2 border-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Split: Real Classroom Photo Bento Stack */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              {/* Main Portrait Classroom Photo */}
              <div className="neo-card overflow-hidden rounded-3xl bg-[#FFFFFF] p-2.5">
                <div className="overflow-hidden rounded-2xl aspect-[4/5] bg-[#0F172A]">
                  <img
                    src={academyConfig.images.aboutPortrait}
                    alt="Young learners studying in our sunlit classroom at Vision Classes"
                    className="h-full w-full object-cover object-center scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs font-playful font-semibold text-[#0F172A]">
                  <span>Bright Classrooms</span>
                  <span className="rounded-full border border-[#0F172A] bg-[#FFD43B] px-2.5 py-0.5">
                    Muthaval, Bhiwandi
                  </span>
                </div>
              </div>

              {/* Overlapping Secondary Real Classroom Photo */}
              <div className="hidden sm:block absolute -bottom-6 -right-5 w-52 neo-card overflow-hidden rounded-2xl bg-[#FFFFFF] p-1.5 rotate-2">
                <div className="overflow-hidden rounded-xl aspect-[4/3]">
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

          {/* Right Split: Editorial Narrative & Colorful Stickers */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the Academy"
              pillColor="#34D399"
              title="Education That Builds Confidence and Capability."
              description="At Vision Classes & Computer Academy, we make learning clear, approachable, and fun—combining Std 1st to 12th academic coaching with practical computer education under one cheerful roof."
            />

            <Reveal delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-[#0F172A]/80 font-medium">
                Whether your child is in primary school learning foundational concepts, preparing
                for board exams in Std 10th or 12th, or learning Basic Computers, MS-Office,
                Tally &amp; C++, Web Designing, or Typing—our friendly teachers guide every learner
                step by step.
              </p>
            </Reveal>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {aboutHighlights.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Reveal
                    key={item.title}
                    delay={0.06 * idx}
                    className={`neo-card rounded-2xl bg-[#FFFFFF] p-4.5 ${
                      idx === aboutHighlights.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        style={{ backgroundColor: item.tint }}
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0F172A] text-[#0F172A]"
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#0F172A]/75">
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
