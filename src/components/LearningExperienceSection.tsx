import React from 'react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

export const LearningExperienceSection: React.FC = () => {
  return (
    <section
      id="learning-experience"
      className="bg-[#E0F2FE]/60 py-20 sm:py-24 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside Our Classrooms"
          pillColor="#C4B5FD"
          title="Real Students. Real Energy. Everyday Progress."
          description="Take a peek inside our classrooms in Muthaval—bright desks, interactive whiteboard explanations, and focused daily practice."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {academyConfig.learningExperience.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={0.05 * idx}
              className={`neo-card group relative overflow-hidden rounded-3xl bg-[#FFFFFF] p-2.5 ${item.span} flex flex-col`}
            >
              <div
                className={`relative overflow-hidden rounded-2xl bg-[#0F172A] ${
                  idx === 0 ? 'min-h-[290px] lg:flex-1' : 'h-60'
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.subtitle}`}
                  className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                    idx === 0 ? 'scale-[1.06]' : ''
                  }`}
                  loading="lazy"
                />
                <span
                  style={{ backgroundColor: item.tagBg }}
                  className="absolute top-3 left-3 rounded-full border-2 border-[#0F172A] px-3 py-1 font-playful text-xs font-semibold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]"
                >
                  {item.subtitle}
                </span>
              </div>

              <div className="px-2.5 pt-4 pb-2">
                <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#0F172A]/75 font-medium">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
