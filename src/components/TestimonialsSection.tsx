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
      className="bg-[#FFFDF7] py-16 sm:py-20 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {verifiedTestimonials.length > 0 ? (
          <>
            <SectionHeading
              eyebrow="Student & Parent Voices"
              pillColor="#FFD43B"
              title="Real Stories From Our Learning Community."
              align="center"
            />
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {verifiedTestimonials.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={0.06 * idx}
                  className="neo-card rounded-3xl bg-[#FFFFFF] p-7 flex flex-col justify-between"
                >
                  <div>
                    <MessageSquareQuote className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
                    <blockquote className="mt-4 text-sm leading-relaxed font-medium text-[#0F172A]/85">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <div className="mt-6 pt-4 border-t-2 border-dashed border-[#0F172A]/15">
                    <p className="font-display text-base font-bold text-[#0F172A]">
                      {item.authorName}
                    </p>
                    <p className="text-xs font-semibold text-[#2563EB]">{item.authorRole}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <Reveal className="neo-card mx-auto max-w-3xl rounded-3xl bg-[#FFF6CC] p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#FFFFFF] text-[#0F172A]">
              <MessageSquareQuote className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="mt-4 inline-block rounded-full border-2 border-[#0F172A] bg-[#FF6B8B] px-3.5 py-1 font-playful text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Student &amp; Parent Feedback
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Real Voices Only — Share Your Experience!
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#0F172A]/80">
              We only publish genuine, verified reviews from our students and parents. Studied
              with us or visited Vision Classes? We would love to hear your honest feedback!
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onShareFeedbackClick}
                className="neo-btn inline-flex items-center justify-center rounded-full bg-[#FFD43B] px-6 py-2.5 font-playful text-sm font-semibold text-[#0F172A] hover:bg-[#34D399] cursor-pointer"
              >
                Share Your Feedback
              </button>
              <a
                href={academyConfig.contact.phoneHref}
                className="neo-btn inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-2.5 font-playful text-sm font-semibold text-[#0F172A]"
              >
                <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Call Us Directly</span>
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
