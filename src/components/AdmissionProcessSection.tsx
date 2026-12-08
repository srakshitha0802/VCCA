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
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#0B1A30]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="4-Step Admission Process"
            title="A Seamless Start to Your Learning Journey"
            description="No complicated formalities—connect with our counsellors, select your standard or computer track, and begin learning with confidence."
          />

          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={onEnquireClick}
              className="btn-primary inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold cursor-pointer shrink-0"
            >
              <span>Start Admission Enquiry</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academyConfig.admissionSteps.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={0.06 * idx}
              className="editorial-card flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1A30] border border-[#D4AF37]/50 font-serif-display text-lg font-bold text-[#D4AF37]">
                  {item.step}
                </span>
                <div
                  className="h-[1px] flex-1 ml-4 bg-gradient-to-r from-[#D4AF37]/60 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#0B1A30]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
