import React, { useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'
import { CurveTextureBackdrop } from './CurveTextures'

interface EnquirySectionProps {
  selectedCourse: string
  onCourseChange: (courseTitle: string) => void
}

interface FormState {
  studentName: string
  parentName: string
  mobile: string
  email: string
  currentClass: string
  preferredMode: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormState | 'interestedCourse', string>>

const LEARNING_MODES = [
  { value: 'In-Person Classroom Coaching', label: 'Classroom Coaching' },
  { value: 'In-Person Computer Lab Practicals', label: 'Computer Lab' },
  { value: 'Both Academic & Computer Program', label: 'Both Programs' },
]

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  selectedCourse,
  onCourseChange,
}) => {
  const courseOptions = [
    ...academyConfig.courses.map((c) => c.title),
    ...(academyConfig.programsFlags.abacusOffered
      ? [academyConfig.additionalAbacusCourse.title]
      : []),
    'General Academic & Computer Enquiry',
  ]

  const activeCourse = selectedCourse || courseOptions[0]

  const [form, setForm] = useState<FormState>({
    studentName: '',
    parentName: '',
    mobile: '',
    email: '',
    currentClass: '',
    preferredMode: LEARNING_MODES[0].value,
    message: '',
  })

  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string
    message: string
  } | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    if (name === 'interestedCourse') {
      onCourseChange(value)
      setSuccessInfo(null)
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
    if (errors[name as keyof FormState | 'interestedCourse']) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (submitError) setSubmitError(null)
  }

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {}
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.'
    }
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s name.'
    }
    const digits = form.mobile.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.'
    }
    if (!activeCourse) {
      nextErrors.interestedCourse = 'Please select an interested course.'
    }
    if (!form.currentClass.trim()) {
      nextErrors.currentClass = 'Please enter the current class or education level.'
    }
    if (!form.preferredMode) {
      nextErrors.preferredMode = 'Please select a preferred learning mode.'
    }
    return nextErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const clientErrors = validateClient()
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      return
    }

    setSubmitting(true)
    setSubmitError(null)

    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiry'

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...form, interestedCourse: activeCourse }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.success) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors)
        }
        throw new Error(
          data.message ||
            'Unable to submit your enquiry right now. Please call +91 98338 82256.',
        )
      }

      setSuccessInfo({
        referenceId: data.referenceId || 'RECORDED',
        message:
          data.message ||
          'Thank you for your enquiry. Our admissions desk will reach out shortly.',
      })
      setForm({
        studentName: '',
        parentName: '',
        mobile: '',
        email: '',
        currentClass: '',
        preferredMode: LEARNING_MODES[0].value,
        message: '',
      })
      onCourseChange('')
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Connection error while submitting. Please call +91 98338 82256 directly.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const getInputClass = (hasError?: string) =>
    `mt-1.5 w-full rounded-xl border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1A30] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
        : 'border-[#CBD5E1] focus:border-[#0B1A30] focus:ring-[#D4AF37]/30'
    }`

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-20"
    >
      <CurveTextureBackdrop />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Admissions Enquiry"
              title="Get in Touch"
              description="Fill out the form with the student’s class, medium, or computer course interest, and our academic team will reach out to you shortly."
            />

            <Reveal delay={0.08} className="mt-8 space-y-5">
              <div className="rounded-2xl bg-[#0B1A30] border border-[#D4AF37]/35 p-6 text-[#FFFFFF] shadow-md">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Direct Admissions Helpline
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={academyConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2.5 font-serif-display text-2xl font-bold text-[#FFFFFF] hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{academyConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={academyConfig.contact.secondaryPhoneHref}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-[#CBD5E1] hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{academyConfig.contact.secondaryPhoneDisplay}</span>
                  </a>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  Call directly for instant batch availability, medium details, and admission
                  counselling.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B1A30]/10 p-6 shadow-xs">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#1E3A8A]">
                  Campus Address
                </p>
                <div className="mt-3 flex items-start gap-3 text-sm text-[#475569] leading-relaxed">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF9F6] border border-[#D4AF37]/40 text-[#D4AF37]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{academyConfig.contact.address.fullFormatted}</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Card (Styled after Design System & Mobile Enquiry Form) */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#D4AF37]/30 p-6 sm:p-9 shadow-[0_20px_50px_-15px_rgba(11,26,48,0.12)]">
              <div className="mb-6 pb-5 border-b border-[#0B1A30]/10 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#0B1A30]">
                    Student &amp; Parent Enquiry Form
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                    Fields marked with <span className="text-[#DC2626] font-semibold">*</span> are
                    required.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-[#D4AF37]/50 px-3.5 py-1.5 text-xs font-semibold text-[#0B1A30]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  <span>Direct Academy Desk</span>
                </span>
              </div>

              {successInfo ? (
                <div
                  role="status"
                  className="rounded-2xl border border-[#16A34A]/35 bg-[#FAF9F6] p-8 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-serif-display text-2xl font-bold text-[#0B1A30]">
                    Enquiry Submitted Successfully
                  </h4>
                  <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                    {successInfo.message}
                  </p>
                  <div className="mt-4 inline-block rounded-full border border-[#D4AF37]/60 bg-[#FFFFFF] px-4 py-1.5 text-xs font-bold text-[#0B1A30]">
                    Reference ID: {successInfo.referenceId}
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSuccessInfo(null)}
                      className="btn-primary inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-[#DC2626]/40 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#DC2626] mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Student&apos;s Full Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        value={form.studentName}
                        onChange={handleChange}
                        placeholder="Enter student’s full name"
                        className={getInputClass(errors.studentName)}
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Parent&apos;s / Guardian&apos;s Name{' '}
                        <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder="Enter parent or guardian’s name"
                        className={getInputClass(errors.parentName)}
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.parentName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="mobile"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Mobile Number <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="mt-1.5 flex rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] overflow-hidden focus-within:border-[#0B1A30] focus-within:ring-2 focus-within:ring-[#D4AF37]/30">
                        <span className="inline-flex items-center px-3 bg-[#FAF9F6] border-r border-[#E2E8F0] text-xs font-semibold text-[#0B1A30]">
                          +91
                        </span>
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          required
                          value={form.mobile}
                          onChange={handleChange}
                          placeholder="98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1A30] placeholder:text-[#94A3B8] focus:outline-none"
                        />
                      </div>
                      {errors.mobile && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Optional email address"
                        className={getInputClass(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="interestedCourse"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Select Course of Interest <span className="text-[#DC2626]">*</span>
                      </label>
                      <select
                        id="interestedCourse"
                        name="interestedCourse"
                        required
                        value={activeCourse}
                        onChange={handleChange}
                        className={getInputClass(errors.interestedCourse)}
                      >
                        {courseOptions.map((title) => (
                          <option key={title} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                      {errors.interestedCourse && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.interestedCourse}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="currentClass"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                      >
                        Current Education Level <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="currentClass"
                        name="currentClass"
                        type="text"
                        required
                        value={form.currentClass}
                        onChange={handleChange}
                        placeholder="e.g. Std 5th, Std 10th, Std 12th, Beginner"
                        className={getInputClass(errors.currentClass)}
                      />
                      {errors.currentClass && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.currentClass}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Segmented Pill Selector for Preferred Mode (Image 4 motif) */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]">
                      Preferred Mode of Learning <span className="text-[#DC2626]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred Mode of Learning"
                      className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] p-1.5"
                    >
                      {LEARNING_MODES.map((mode) => {
                        const isSelected = form.preferredMode === mode.value
                        return (
                          <button
                            key={mode.value}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, preferredMode: mode.value }))
                              if (errors.preferredMode) {
                                setErrors((prev) => ({ ...prev, preferredMode: undefined }))
                              }
                            }}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFFFFF] text-[#0B1A30] border border-[#D4AF37] shadow-xs'
                                : 'text-[#475569] hover:text-[#0B1A30]'
                            }`}
                          >
                            {mode.label}
                          </button>
                        )
                      })}
                    </div>
                    {errors.preferredMode && (
                      <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        {errors.preferredMode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B1A30]"
                    >
                      Your Message / Query
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Mention preferred medium (English/Semi/Marathi), batch timing, or questions..."
                      className={getInputClass()}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <ArrowUpRight className="h-4.5 w-4.5 text-[#D4AF37]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
