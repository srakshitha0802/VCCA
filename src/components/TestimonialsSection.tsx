import React from 'react'
import { MessageSquareQuote, Phone } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

interface TestimonialsSectionProps {
  onShareFeedbackClick: () => void
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onShareFeedbackClick,
}) => {
  const { verifiedTestimonials, showFeedbackInvitationWhenEmpty } = academyConfig.testimonials

  if (verifiedTestimonials.length === 0 && !showFeedbackInvitationWhenEmpty) {
    return null
  }

  return (
    <section
      id="testimonials"
      className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#0B1A30]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {verifiedTestimonials.length > 0 ? (
          <>
            <SectionHeading
              eyebrow="Student & Parent Voices"
              title="Student Success Stories"
              align="center"
            />
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {verifiedTestimonials.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={0.06 * idx}
                  className="editorial-card rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <MessageSquareQuote className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#334155]">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#0B1A30]/10">
                    <p className="text-base font-bold text-[#0B1A30]">{item.authorName}</p>
                    <p className="text-xs font-semibold text-[#1E3A8A]">{item.authorRole}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <Reveal className="mx-auto max-w-3xl rounded-2xl bg-[#FAF9F6] border border-[#D4AF37]/40 p-8 sm:p-10 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1A30] text-[#D4AF37]">
              <MessageSquareQuote className="h-5.5 w-5.5" aria-hidden="true" />
            </div>
            <span className="mt-4 inline-block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#1E3A8A]">
              Student &amp; Parent Feedback
            </span>
            <h2 className="mt-2.5 font-serif-display text-2xl sm:text-3xl font-bold text-[#0B1A30]">
              Verified Voices — Share Your Experience
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
              We publish only genuine, verified feedback from our students and parents. Studied
              with us or visited Vision Classes? We would love to hear your honest experience.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onShareFeedbackClick}
                className="btn-primary inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Share Your Feedback
              </button>
              <a
                href={academyConfig.contact.phoneHref}
                className="btn-secondary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Call Us Directly</span>
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
