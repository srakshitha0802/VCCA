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
      className="bg-[#0F172A] text-[#FFFDF7] py-20 sm:py-24 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Vision Classes"
          pillColor="#FFD43B"
          title="Cool Vibe. Serious Learning. Real Care."
          description="Parents trust our supportive discipline, and students love our friendly, crystal-clear way of teaching both school subjects and computers."
          theme="dark"
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {academyConfig.whyChooseUs.map((feature, idx) => {
            const Icon = whyIcons[feature.iconName]
            return (
              <Reveal
                key={feature.number}
                delay={0.05 * idx}
                style={{ backgroundColor: feature.tint }}
                className="group rounded-3xl border-2 border-[#0F172A] p-7 text-[#0F172A] shadow-[5px_5px_0px_#FFFDF7] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#FFFFFF] text-[#0F172A]">
                    <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </div>
                  <span className="font-playful text-2xl font-bold text-[#0F172A]/45 group-hover:text-[#0F172A] transition-colors">
                    #{feature.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-extrabold text-[#0F172A]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#0F172A]/85">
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
