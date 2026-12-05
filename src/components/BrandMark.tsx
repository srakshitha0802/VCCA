import React from 'react'

interface BrandMarkProps {
  variant?: 'light' | 'dark'
  size?: number
  className?: string
}

/**
 * Playful & modern Gen-Z geometric crest for Vision Classes & Computer Academy.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  size = 44,
  className = '',
}) => {
  const fill = variant === 'light' ? '#FFD43B' : '#FFD43B'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="16"
        fill={fill}
        stroke="#0F172A"
        strokeWidth="3.2"
      />
      <path
        d="M17.5 21L32 45.5L46.5 21"
        stroke="#0F172A"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 21L32 32.5L38.5 21"
        stroke="#2563EB"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="16" r="4" fill="#FF6B8B" stroke="#0F172A" strokeWidth="2.2" />
    </svg>
  )
}
