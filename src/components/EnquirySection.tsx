import React, { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, MapPin, Phone, Send, Sparkles } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { Reveal, SectionHeading } from './MotionPrimitives'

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
  'In-Person Classroom Coaching',
  'In-Person Computer Lab Practicals',
  'Both Academic & Computer Program',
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
    preferredMode: LEARNING_MODES[0],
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
        preferredMode: LEARNING_MODES[0],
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

  const inputClasses =
    'mt-1.5 w-full rounded-xl border-2 border-[#0F172A] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] placeholder:text-[#0F172A]/40 focus:bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-[#FFD43B]'

  return (
    <section
      id="enquiry"
      className="bg-[#C4B5FD]/35 py-20 sm:py-24 border-b-2 border-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Admissions Enquiry"
              pillColor="#FFD43B"
              title="Ready to Join? Let’s Talk!"
              description="Send us your student’s class, medium, or computer course interest. Our team will share batch timings, syllabus overview, and fee details."
            />

            <Reveal delay={0.08} className="mt-8 space-y-5">
              <div className="neo-card rounded-3xl bg-[#FFD43B] p-6">
                <p className="font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]/80">
                  Direct Admissions Helpline
                </p>
                <div className="mt-2 flex flex-col gap-1.5">
                  <a
                    href={academyConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold text-[#0F172A] hover:text-[#2563EB] transition-colors"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>{academyConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={academyConfig.contact.secondaryPhoneHref}
                    className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-[#0F172A]/85 hover:text-[#2563EB] transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{academyConfig.contact.secondaryPhoneDisplay}</span>
                  </a>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#0F172A]/85">
                  Call directly for instant batch &amp; admission guidance.
                </p>
              </div>

              <div className="neo-card rounded-3xl bg-[#FFFFFF] p-6">
                <p className="font-playful text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Visit Our Academy
                </p>
                <div className="mt-2.5 flex items-start gap-2.5 text-sm font-medium text-[#0F172A]/85 leading-relaxed">
                  <MapPin className="h-5 w-5 text-[#FF6B8B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{academyConfig.contact.address.fullFormatted}</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Card */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="neo-card rounded-3xl bg-[#FFFFFF] p-6 sm:p-9">
              <div className="mb-6 pb-5 border-b-2 border-dashed border-[#0F172A]/15 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
                    Student &amp; Parent Enquiry Form
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0F172A]/70">
                    Fields with <span className="text-[#FF6B8B] font-bold">*</span> help us reach
                    out quickly.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-2 border-[#0F172A] bg-[#34D399] px-3 py-1 font-playful text-xs font-semibold text-[#0F172A]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fast Reply</span>
                </span>
              </div>

              {successInfo ? (
                <div
                  role="status"
                  className="rounded-2xl border-2 border-[#0F172A] bg-[#FFF6CC] p-7 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#34D399] text-[#0F172A]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-extrabold text-[#0F172A]">
                    Yay! Enquiry Received
                  </h4>
                  <p className="mt-2 text-sm font-medium text-[#0F172A]/80 max-w-md mx-auto leading-relaxed">
                    {successInfo.message}
                  </p>
                  <div className="mt-4 inline-block rounded-full border-2 border-[#0F172A] bg-[#FFFFFF] px-4 py-1.5 font-playful text-xs font-bold text-[#0F172A]">
                    Reference ID: {successInfo.referenceId}
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSuccessInfo(null)}
                      className="neo-btn inline-flex items-center justify-center rounded-full bg-[#FFD43B] px-5 py-2.5 font-playful text-sm font-semibold text-[#0F172A] cursor-pointer"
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
                      className="flex items-start gap-3 rounded-2xl border-2 border-[#0F172A] bg-[#FFE4E6] px-4 py-3 text-sm font-semibold text-[#0F172A]"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#E11D48] mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                      >
                        Student Name <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        value={form.studentName}
                        onChange={handleChange}
                        placeholder="Enter student’s full name"
                        className={inputClasses}
                      />
                      {errors.studentName && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parentName"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                      >
                        Parent / Guardian Name <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder="Enter parent or guardian’s name"
                        className={inputClasses}
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.parentName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="mobile"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                      >
                        Mobile Number <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="e.g. 98XXXXXXXX"
                        className={inputClasses}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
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
                        className={inputClasses}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="interestedCourse"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                      >
                        Interested Course <span className="text-[#E11D48]">*</span>
                      </label>
                      <select
                        id="interestedCourse"
                        name="interestedCourse"
                        required
                        value={activeCourse}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        {courseOptions.map((title) => (
                          <option key={title} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                      {errors.interestedCourse && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.interestedCourse}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="currentClass"
                        className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                      >
                        Current Class / Level <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        id="currentClass"
                        name="currentClass"
                        type="text"
                        required
                        value={form.currentClass}
                        onChange={handleChange}
                        placeholder="e.g. Std 5th, Std 10th, Std 12th, Beginner"
                        className={inputClasses}
                      />
                      {errors.currentClass && (
                        <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                          {errors.currentClass}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredMode"
                      className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                    >
                      Preferred Learning Mode <span className="text-[#E11D48]">*</span>
                    </label>
                    <select
                      id="preferredMode"
                      name="preferredMode"
                      required
                      value={form.preferredMode}
                      onChange={handleChange}
                      className={inputClasses}
                    >
                      {LEARNING_MODES.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                    {errors.preferredMode && (
                      <p className="mt-1 text-xs font-semibold text-[#E11D48]">
                        {errors.preferredMode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-playful text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                    >
                      Message / Questions
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Mention preferred medium (English/Semi/Marathi), batch timing, or questions..."
                      className={inputClasses}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="neo-btn w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFD43B] px-6 py-3.5 font-playful text-base font-semibold text-[#0F172A] hover:bg-[#34D399] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" aria-hidden="true" />
                        <span>Submit Admission Enquiry</span>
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
