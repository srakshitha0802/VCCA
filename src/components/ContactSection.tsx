import React, { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

export const ContactSection: React.FC = () => {
  const { contact, brand } = academyConfig
  const whatsappUrl = `https://wa.me/${contact.whatsapp.numberDigits}?text=${encodeURIComponent(
    contact.whatsapp.prefillText,
  )}`

  const [quickForm, setQuickForm] = useState({
    name: '',
    mobile: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [quickError, setQuickError] = useState<string | null>(null)
  const [quickSuccess, setQuickSuccess] = useState<string | null>(null)

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setQuickError(null)
    setQuickSuccess(null)

    const trimmedName = quickForm.name.trim()
    const digits = quickForm.mobile.replace(/\D/g, '')
    if (trimmedName.length < 2) {
      setQuickError('Please enter your name.')
      return
    }
    if (digits.length < 10 || digits.length > 13) {
      setQuickError('Please enter a valid 10-digit mobile number.')
      return
    }

    setSending(true)
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiry'
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          studentName: trimmedName,
          parentName: trimmedName,
          mobile: quickForm.mobile.trim(),
          email: '',
          interestedCourse: 'General Academic & Computer Enquiry',
          currentClass: 'Contact Desk Callback Request',
          preferredMode: 'In-Person Classroom Coaching',
          message: quickForm.message.trim() || 'Requested callback from Contact section.',
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to send message. Please call +91 98338 82256.',
        )
      }
      setQuickSuccess(
        `Message received (Ref: ${data.referenceId || 'RECORDED'}). We will reach out shortly.`,
      )
      setQuickForm({ name: '', mobile: '', message: '' })
    } catch (err) {
      setQuickError(
        err instanceof Error
          ? err.message
          : 'Unable to send message right now. Please call +91 98338 82256.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Visit Us"
          title="Visit Vision Classes in Muthaval, Bhiwandi"
          description="Parents and students are welcome to call or visit Shreyas Apartment near Jai Malhar Office to tour our classrooms and air-conditioned computer lab."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column */}
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <div className="editorial-card rounded-2xl p-7 space-y-6">
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#0B1A30]">
                  {brand.name}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                  {brand.category}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#0B1A30]/10">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#D4AF37]/45 text-[#D4AF37]">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#64748B]">
                      Address
                    </p>
                    <address className="not-italic mt-1 text-sm leading-relaxed text-[#0B1A30]">
                      {contact.address.fullFormatted}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#D4AF37]/45 text-[#1E3A8A]">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#64748B]">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      <a
                        href={contact.phoneHref}
                        className="text-base font-bold text-[#0B1A30] hover:text-[#1E3A8A] transition-colors"
                      >
                        {contact.phoneDisplay}
                      </a>
                      <a
                        href={contact.secondaryPhoneHref}
                        className="text-base font-semibold text-[#475569] hover:text-[#1E3A8A] transition-colors"
                      >
                        {contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#D4AF37]/45 text-[#0B1A30]">
                    <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-wider text-[#64748B]">
                      Academy Timings
                    </p>
                    {contact.businessTimings.verified &&
                    contact.businessTimings.schedule.length > 0 ? (
                      <ul className="mt-1 space-y-1 text-sm text-[#0B1A30]">
                        {contact.businessTimings.schedule.map((slot) => (
                          <li key={slot.days}>
                            <span className="font-semibold">{slot.days}:</span> {slot.hours}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-sm text-[#475569]">
                        {contact.businessTimings.unverifiedNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={contact.phoneHref}
                  className="btn-primary inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                {contact.whatsapp.verified && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <a
                  href={contact.address.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Callback Form */}
            <div className="editorial-card rounded-2xl p-7">
              <h3 className="font-serif-display text-xl font-bold text-[#0B1A30]">
                Request a Quick Callback
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Share your number and brief query—we will call you back shortly.
              </p>

              <form onSubmit={handleQuickSubmit} noValidate className="mt-4 space-y-3.5">
                {quickError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#991B1B]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#DC2626] mt-0.5" />
                    <span>{quickError}</span>
                  </div>
                )}
                {quickSuccess && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-[#16A34A]/35 bg-[#F0FDF4] px-3 py-2.5 text-xs font-medium text-[#166534]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] mt-0.5" />
                    <span>{quickSuccess}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="name"
                    aria-label="Your Name"
                    placeholder="Your Name *"
                    value={quickForm.name}
                    onChange={(e) =>
                      setQuickForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1A30] placeholder:text-[#94A3B8] focus:bg-[#FFFFFF] focus:border-[#0B1A30] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                  />
                  <input
                    type="tel"
                    name="mobile"
                    aria-label="Mobile Number"
                    placeholder="Mobile Number *"
                    value={quickForm.mobile}
                    onChange={(e) =>
                      setQuickForm((prev) => ({ ...prev, mobile: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1A30] placeholder:text-[#94A3B8] focus:bg-[#FFFFFF] focus:border-[#0B1A30] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                  />
                </div>
                <textarea
                  name="message"
                  aria-label="Message"
                  rows={2}
                  placeholder="How can we help? (Optional)"
                  value={quickForm.message}
                  onChange={(e) =>
                    setQuickForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1A30] placeholder:text-[#94A3B8] focus:bg-[#FFFFFF] focus:border-[#0B1A30] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-navy inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-60 cursor-pointer"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  )}
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </Reveal>

          {/* Right Column: Google Maps */}
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col">
            <div className="editorial-card flex-1 overflow-hidden rounded-2xl p-2.5 flex flex-col min-h-[420px]">
              <iframe
                title="Vision Classes & Computer Academy Location Map — Muthaval, Bhiwandi"
                src={contact.address.googleMapsEmbedSrc}
                className="w-full flex-1 min-h-[380px] rounded-xl border border-[#0B1A30]/10"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0B1A30]">
                <span className="text-[#475569]">
                  Landmark: {contact.address.landmark}, {contact.address.city} –{' '}
                  {contact.address.pinCode}
                </span>
                <a
                  href={contact.address.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1E3A8A] hover:text-[#D4AF37] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
