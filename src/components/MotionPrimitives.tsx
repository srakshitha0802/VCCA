import React from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

const EASE_BOUNCY = [0.22, 1, 0.36, 1] as const

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
  children: React.ReactNode
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 20,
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
      transition={{ duration: 0.52, delay, ease: EASE_BOUNCY }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  pillColor?: string
  id?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  pillColor = '#FFD43B',
  id,
}) => {
  const isDark = theme === 'dark'
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'

  return (
    <Reveal className={alignClasses} id={id}>
      <span
        style={{ backgroundColor: pillColor }}
        className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F172A] px-3.5 py-1 font-playful text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A] shadow-[2px_2px_0px_#0F172A]"
      >
        <span className="h-2 w-2 rounded-full bg-[#0F172A]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </span>

      <h2
        className={`mt-5 font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.1] tracking-tight ${
          isDark ? 'text-[#FFFDF7]' : 'text-[#0F172A]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? 'text-[#E2E8F0]' : 'text-[#0F172A]/75'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
