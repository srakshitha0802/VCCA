import React from 'react'
import { ArrowRight } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

interface AdmissionProcessSectionProps {
  onEnquireClick: () => void
}

export const AdmissionProcessSection: React.FC<AdmissionProcessSectionProps> = ({
  onEnquireClick,
}) => {
  return (
    <section
      id="admissions"
      className="bg-[#FFFDF7] py-20 sm:py-24 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Easy 4-Step Admission"
            pillColor="#34D399"
            title="Joining Vision Classes Is Super Simple."
            description="No complicated paperwork—chat with our team, pick your Std or computer batch, and jump straight into learning."
          />

          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={onEnquireClick}
              className="neo-btn inline-flex items-center gap-2.5 rounded-full bg-[#FFD43B] px-6 py-3.5 font-playful text-base font-semibold text-[#0F172A] hover:bg-[#34D399] cursor-pointer shrink-0"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academyConfig.admissionSteps.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={0.06 * idx}
              className="neo-card flex flex-col rounded-3xl bg-[#FFFFFF] p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ backgroundColor: item.tint }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#0F172A] font-playful text-lg font-bold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]"
                >
                  {item.step}
                </span>
                <div className="h-[2px] flex-1 ml-4 bg-[#0F172A]/15" aria-hidden="true" />
              </div>

              <h3 className="mt-6 font-display text-xl font-extrabold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#0F172A]/75">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
