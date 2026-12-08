import React from 'react'
import { motion, useReducedMotion, useScroll, useSpring, type HTMLMotionProps } from 'framer-motion'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
  children: React.ReactNode
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = '',
  ...props
}) => {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Top Champagne Gold scroll progress indicator bar.
 */
export const ScrollProgressBar: React.FC = () => {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (prefersReduced) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#D4AF37] via-[#F3E8C8] to-[#1E3A8A] pointer-events-none"
    />
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  id?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  id,
}) => {
  const isDark = theme === 'dark'
  const isCenter = align === 'center'
  const alignClasses = isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'

  return (
    <Reveal className={alignClasses} id={id}>
      <div
        className={`inline-flex items-center gap-2.5 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[1px] w-6 bg-[#D4AF37]" aria-hidden="true" />
        <span
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            isDark ? 'text-[#D4AF37]' : 'text-[#1E3A8A]'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && <span className="h-[1px] w-6 bg-[#D4AF37]" aria-hidden="true" />}
      </div>

      <h2
        className={`mt-3.5 font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.14] tracking-tight ${
          isDark ? 'text-[#FFFFFF]' : 'text-[#0B1A30]'
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-4 h-[2px] w-16 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/20 ${
          isCenter ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />

      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
