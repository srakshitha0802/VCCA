import React from 'react'

interface BrandMarkProps {
  variant?: 'light' | 'dark'
  size?: number
  className?: string
}

/**
 * Refined Champagne Gold & Deep Navy crest for Vision Classes & Computer Academy.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  size = 44,
  className = '',
}) => {
  const isDarkBg = variant === 'dark' || variant === 'light'
  const bgFill = isDarkBg ? '#0F223D' : '#0B1A30'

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
      <defs>
        <linearGradient id="goldCrestGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3E8C8" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B89020" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={bgFill}
        stroke="url(#goldCrestGrad)"
        strokeWidth="2"
      />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="10"
        stroke="#D4AF37"
        strokeOpacity="0.28"
        strokeWidth="1"
      />

      {/* Scholarly mortarboard top accent */}
      <path
        d="M32 13L45 18.5L32 24L19 18.5L32 13Z"
        fill="url(#goldCrestGrad)"
        fillOpacity="0.92"
      />
      <path
        d="M42.5 20V26"
        stroke="#D4AF37"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Architectural V monogram */}
      <path
        d="M20.5 27L32 49L43.5 27"
        stroke="url(#goldCrestGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 27L32 36L36.5 27"
        stroke="#FFFFFF"
        strokeOpacity="0.9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
