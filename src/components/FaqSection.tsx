import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'
import { CurveTextureBackdrop } from './CurveTextures'

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-20">
      <CurveTextureBackdrop />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          description="Got questions? We have answers about our coaching classes, computer courses, and admissions."
          align="center"
        />

        <Reveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#D4AF37]/40 shadow-[0_14px_35px_-15px_rgba(11,26,48,0.1)] divide-y divide-[#D4AF37]/25">
            {academyConfig.faqs.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.question} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6]/70 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-[1.0625rem] font-bold text-[#0B1A30]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm sm:text-[0.95rem] leading-relaxed text-[#475569]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
