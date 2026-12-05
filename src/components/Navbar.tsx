import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Menu, Phone, Sparkles, X } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { BrandMark } from './BrandMark'

interface NavbarProps {
  onEnquireClick: (courseTitle?: string) => void
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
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
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Strip */}
      <div className="bg-[#0F172A] text-[#FFFDF7] border-b-2 border-[#0F172A] text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="h-3.5 w-3.5 text-[#FFD43B] shrink-0" aria-hidden="true" />
            <span className="truncate font-medium">
              {academyConfig.contact.address.shortLocation}
            </span>
          </div>
          <a
            href={academyConfig.contact.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#FFD43B] hover:text-[#FFFFFF] transition-colors shrink-0"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{academyConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Bar */}
      <div
        className={`transition-all duration-200 border-b-2 border-[#0F172A] ${
          scrolled ? 'bg-[#FFFDF7]/95 backdrop-blur-md' : 'bg-[#FFFDF7]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Left Brand */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#home')
              }}
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl pr-2"
            >
              <BrandMark
                size={44}
                className="transition-transform duration-200 group-hover:-rotate-6 shrink-0"
              />
              <div className="leading-tight">
                <span className="block font-display text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">
                  {academyConfig.brand.shortName}
                </span>
                <span className="inline-block font-playful text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  &amp; {academyConfig.brand.subBrand}
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-2">
              {academyConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold text-[#0F172A]/85 hover:bg-[#FFF6CC] hover:text-[#0F172A] transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="neo-btn ml-2 inline-flex items-center gap-2 rounded-full bg-[#FFD43B] px-5 py-2.5 font-playful text-sm font-semibold text-[#0F172A] hover:bg-[#34D399] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Enquire Now</span>
              </button>
            </nav>

            {/* Mobile Trigger */}
            <div className="flex lg:hidden items-center gap-2.5">
              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="neo-btn hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFD43B] px-4 py-2 font-playful text-xs font-semibold text-[#0F172A] cursor-pointer"
              >
                <span>Enquire</span>
              </button>
              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="neo-btn inline-flex items-center justify-center rounded-xl bg-[#FFFFFF] p-2.5 text-[#0F172A] cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t-2 border-[#0F172A] bg-[#FFFDF7]"
            >
              <nav
                aria-label="Mobile Navigation"
                className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col gap-1.5"
              >
                {academyConfig.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className="rounded-xl px-4 py-2.5 text-base font-semibold text-[#0F172A] hover:bg-[#FFD43B]/40 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-3 pt-4 border-t-2 border-[#0F172A]/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onEnquireClick()
                    }}
                    className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD43B] px-5 py-3 font-playful text-sm font-semibold text-[#0F172A] cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Enquire Now</span>
                  </button>
                  <a
                    href={academyConfig.contact.phoneHref}
                    className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0F172A]"
                  >
                    <Phone className="h-4 w-4 text-[#2563EB]" />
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
