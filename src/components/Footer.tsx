import React from 'react'
import { MapPin, Phone } from 'lucide-react'
import { academyConfig } from '../config/academyConfig'
import { BrandMark } from './BrandMark'

const CURRENT_YEAR = new Date().getFullYear()

export const Footer: React.FC = () => {
  const { brand, contact, navigation, programsFlags } = academyConfig

  const courseCategories = [
    { label: 'Std 1st to 10th Coaching', href: '#courses' },
    { label: 'Std 11th & 12th Coaching', href: '#courses' },
    { label: 'Basic Computer & MS-Office', href: '#courses' },
    { label: 'Tally ERP 9 (GST) & C++', href: '#courses' },
    { label: 'Web Designing & Typing', href: '#courses' },
    ...(programsFlags.abacusOffered
      ? [{ label: 'Abacus Learning', href: '#courses' }]
      : []),
  ]

  return (
    <footer className="bg-[#0B1A30] text-[#FFFFFF] border-t border-[#D4AF37]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <BrandMark variant="light" size={44} />
              <div className="leading-tight">
                <span className="block font-serif-display text-lg font-bold text-[#FFFFFF]">
                  {brand.shortName}
                </span>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  &amp; {brand.subBrand}
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              {brand.footerDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif-display text-sm font-bold tracking-wide text-[#FFFFFF]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#CBD5E1] hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Computer Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-serif-display text-sm font-bold tracking-wide text-[#FFFFFF]">
              Programs &amp; Courses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {courseCategories.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#CBD5E1] hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#F3E8C8] font-semibold transition-colors"
                >
                  <span>Admission Enquiry</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3">
            <h3 className="font-serif-display text-sm font-bold tracking-wide text-[#FFFFFF]">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{contact.address.fullFormatted}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="font-semibold text-[#FFFFFF] hover:text-[#D4AF37] transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={contact.secondaryPhoneHref}
                  className="text-[#CBD5E1] hover:text-[#D4AF37] transition-colors"
                >
                  {contact.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {CURRENT_YEAR} {brand.name}. All rights reserved.
          </p>
          <p>
            {contact.address.landmark}, {contact.address.city}, {contact.address.state} –{' '}
            {contact.address.pinCode}
          </p>
        </div>
      </div>
    </footer>
  )
}
