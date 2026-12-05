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
    { label: 'Basic & MS-Office', href: '#courses' },
    { label: 'Tally ERP 9 (GST) & C++', href: '#courses' },
    { label: 'Web Designing & Typing', href: '#courses' },
    ...(programsFlags.abacusOffered
      ? [{ label: 'Abacus Learning', href: '#courses' }]
      : []),
  ]

  return (
    <footer className="bg-[#0F172A] text-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <BrandMark variant="light" size={44} />
              <div className="leading-tight">
                <span className="block font-display text-lg font-extrabold text-[#FFFFFF]">
                  {brand.shortName}
                </span>
                <span className="block font-playful text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#FFD43B]">
                  &amp; {brand.subBrand}
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]/80 max-w-sm">
              {brand.footerDescription}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-playful text-xs font-bold uppercase tracking-[0.16em] text-[#FFD43B]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#E2E8F0]/80 hover:text-[#FFD43B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-playful text-xs font-bold uppercase tracking-[0.16em] text-[#34D399]">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {courseCategories.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#E2E8F0]/80 hover:text-[#34D399] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  className="text-[#FFD43B] hover:text-[#FFFFFF] font-semibold transition-colors"
                >
                  Admission Enquiry →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-playful text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B8B]">
              Contact Us
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-[#E2E8F0]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#FFD43B] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{contact.address.fullFormatted}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-[#34D399] shrink-0" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="font-bold text-[#FFFFFF] hover:text-[#FFD43B] transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-[#C4B5FD] shrink-0" aria-hidden="true" />
                <a
                  href={contact.secondaryPhoneHref}
                  className="font-semibold text-[#E2E8F0] hover:text-[#FFD43B] transition-colors"
                >
                  {contact.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#FFFFFF]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E2E8F0]/65 font-medium">
          <p>
            © {CURRENT_YEAR} {brand.name}. All rights reserved.
          </p>
          <p>Muthaval, Bhiwandi, Maharashtra – {contact.address.pinCode}</p>
        </div>
      </div>
    </footer>
  )
}
