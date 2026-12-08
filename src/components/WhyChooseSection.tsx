import React from 'react'
import {
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  MonitorCheck,
  UserCheck,
  Users,
} from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

const whyIcons = {
  Users,
  HeartHandshake,
  Lightbulb,
  MonitorCheck,
  UserCheck,
  GraduationCap,
}

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#0B1A30]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Vision Classes"
          title="Why Choose Us"
          description="Parents trust our supportive discipline, and students appreciate our clear, practical approach to both school academics and computer skills."
          align="center"
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {academyConfig.whyChooseUs.map((feature, idx) => {
            const Icon = whyIcons[feature.iconName]
            const isGoldAccent = idx % 2 === 1

            return (
              <Reveal
                key={feature.number}
                delay={0.05 * idx}
                className={`group rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  isGoldAccent
                    ? 'bg-[#FAF9F6] border-[#D4AF37]/45'
                    : 'bg-[#FFFFFF] border-[#1E3A8A]/20 hover:border-[#D4AF37]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                      isGoldAccent
                        ? 'bg-[#0B1A30] text-[#D4AF37]'
                        : 'bg-[#FAF9F6] border border-[#D4AF37]/40 text-[#1E3A8A]'
                    }`}
                  >
                    <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </div>
                  <span className="font-serif-display text-2xl font-bold text-[#0B1A30]/15 group-hover:text-[#D4AF37] transition-colors">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#0B1A30]">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {feature.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
