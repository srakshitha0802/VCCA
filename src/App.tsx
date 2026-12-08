import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { CoursesSection } from './components/CoursesSection'
import { WhyChooseSection } from './components/WhyChooseSection'
import { LearningExperienceSection } from './components/LearningExperienceSection'
import { AdmissionProcessSection } from './components/AdmissionProcessSection'
import { FaqSection } from './components/FaqSection'
import { EnquirySection } from './components/EnquirySection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { GallerySection } from './components/GallerySection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export function App() {
  const [selectedCourse, setSelectedCourse] = useState('')

  const scrollToEnquiry = (courseTitle?: string) => {
    if (courseTitle) {
      setSelectedCourse(courseTitle)
    }
    const el = document.getElementById('enquiry')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToCourses = () => {
    const el = document.getElementById('courses')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1A30]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:border focus:border-[#D4AF37] focus:bg-[#0B1A30] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>

        <Navbar onEnquireClick={scrollToEnquiry} />

        <main id="main-content" className="flex-1">
          <HeroSection
            onExploreCourses={scrollToCourses}
            onEnquireAdmission={() => scrollToEnquiry()}
          />
          <AboutSection />
          <CoursesSection onEnquireCourse={(title) => scrollToEnquiry(title)} />
          <WhyChooseSection />
          <LearningExperienceSection />
          <AdmissionProcessSection onEnquireClick={() => scrollToEnquiry()} />
          <GallerySection />
          <TestimonialsSection
            onShareFeedbackClick={() =>
              scrollToEnquiry('General Academic & Computer Enquiry')
            }
          />
          <EnquirySection
            selectedCourse={selectedCourse}
            onCourseChange={(courseTitle) => setSelectedCourse(courseTitle)}
          />
          <ContactSection />
          <FaqSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
