import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { BrandMark } from './BrandMark'

interface NavbarProps {
  onEnquireClick: (courseTitle?: string) => void
}

const ACADEMIC_ITEMS = [
  'Std 1st to 10th Coaching',
  'Std 11th & 12th Coaching',
  'Doubt Clarification & Mentoring',
]

const COMPUTER_ITEMS = [
  'Basic Computer Course',
  'MS-Office',
  'Tally (ERP 9 with GST) & C++',
  'Web Designing',
  'Computer Typing',
]

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<'academic' | 'computer' | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    setOpenDropdown(null)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle Top Contact Strip */}
      <div className="bg-[#071222] text-[#E2E8F0] border-b border-[#D4AF37]/20 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
            <span className="truncate font-medium tracking-wide">
              {academyConfig.contact.address.shortLocation}
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={academyConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F3E8C8] hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{academyConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={academyConfig.contact.secondaryPhoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-[#CBD5E1] hover:text-[#D4AF37] transition-colors"
            >
              <span>{academyConfig.contact.secondaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Deep Navy Sticky Navbar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#0B1A30]/95 backdrop-blur-md border-[#D4AF37]/30 shadow-[0_8px_30px_rgba(7,18,34,0.28)]'
            : 'bg-[#0B1A30] border-[#D4AF37]/20'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[4.75rem] items-center justify-between gap-4">
            {/* Brand Identity */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-xl pr-2"
            >
              <BrandMark
                variant="dark"
                size={42}
                className="transition-transform duration-300 group-hover:scale-105 shrink-0"
              />
              <div className="leading-tight">
                <span className="block font-serif-display text-lg sm:text-[1.2rem] font-bold text-[#FFFFFF] tracking-tight">
                  {academyConfig.brand.shortName}
                </span>
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  &amp; {academyConfig.brand.subBrand}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#home')
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#about')
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg"
              >
                About Us
              </a>

              {/* Academic Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('academic')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('#courses')}
                  aria-expanded={openDropdown === 'academic'}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg cursor-pointer"
                >
                  <span>Academic Courses</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {openDropdown === 'academic' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full pt-2 w-64"
                    >
                      <div className="rounded-xl bg-[#FFFFFF] border border-[#D4AF37]/30 shadow-xl py-2">
                        {ACADEMIC_ITEMS.map((title) => (
                          <button
                            key={title}
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null)
                              onEnquireClick(title)
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#0B1A30] hover:bg-[#FAF9F6] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                          >
                            {title}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Computer Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('computer')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('#courses')}
                  aria-expanded={openDropdown === 'computer'}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg cursor-pointer"
                >
                  <span>Computer Courses</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {openDropdown === 'computer' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full pt-2 w-64"
                    >
                      <div className="rounded-xl bg-[#FFFFFF] border border-[#D4AF37]/30 shadow-xl py-2">
                        {COMPUTER_ITEMS.map((title) => (
                          <button
                            key={title}
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null)
                              onEnquireClick(title)
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#0B1A30] hover:bg-[#FAF9F6] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                          >
                            {title}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#gallery')
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg"
              >
                Gallery
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#faq')
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg"
              >
                FAQ
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick('#contact')
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D4AF37] transition-colors rounded-lg"
              >
                Contact
              </a>

              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="btn-primary ml-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Enquire Now</span>
              </button>
            </nav>

            {/* Mobile Trigger */}
            <div className="flex lg:hidden items-center gap-2.5">
              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="btn-primary hidden sm:inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Enquire Now
              </button>
              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#0F223D] p-2.5 text-[#FFFFFF] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-[#D4AF37]/20 bg-[#0B1A30]"
            >
              <nav
                aria-label="Mobile Navigation"
                className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col gap-1"
              >
                {academyConfig.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#E2E8F0] hover:bg-[#13294B] hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-3 pt-4 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onEnquireClick()
                    }}
                    className="btn-primary w-full sm:w-auto inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold cursor-pointer"
                  >
                    Enquire Now
                  </button>
                  <a
                    href={academyConfig.contact.phoneHref}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0F223D] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:border-[#D4AF37]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>{academyConfig.contact.phoneDisplay}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
