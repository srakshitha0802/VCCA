import React from 'react'

interface CurveDividerProps {
  topColor?: string
  bottomColor?: string
  variant?: 'gentle' | 'sweep' | 'double'
  flip?: boolean
  goldAccent?: boolean
  className?: string
}

/**
 * Classy multi-layered architectural SVG curve divider with subtle Champagne Gold hairline accent.
 */
export const CurveDivider: React.FC<CurveDividerProps> = ({
  topColor = '#FAF9F6',
  bottomColor = '#FFFFFF',
  variant = 'gentle',
  flip = false,
  goldAccent = true,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className={`relative w-full overflow-hidden leading-[0] select-none pointer-events-none ${
        flip ? 'scale-x-[-1]' : ''
      } ${className}`}
    >
      {variant === 'gentle' && (
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-20"
        >
          {/* Soft translucent curve texture layer */}
          <path
            d="M0 44C260 92 540 92 840 48C1080 12 1280 18 1440 48V96H0V44Z"
            fill={bottomColor}
            fillOpacity="0.45"
          />
          {/* Main clean curve */}
          <path
            d="M0 64C310 12 630 16 960 58C1160 84 1320 82 1440 60V96H0V64Z"
            fill={bottomColor}
          />
          {goldAccent && (
            <path
              d="M0 64C310 12 630 16 960 58C1160 84 1320 82 1440 60"
              stroke="#D4AF37"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          )}
        </svg>
      )}

      {variant === 'sweep' && (
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-14 sm:h-20 lg:h-24"
        >
          <path
            d="M0 24C360 105 920 105 1440 20V110H0V24Z"
            fill={bottomColor}
            fillOpacity="0.35"
          />
          <path
            d="M0 50C420 108 980 98 1440 32V110H0V50Z"
            fill={bottomColor}
          />
          {goldAccent && (
            <path
              d="M0 50C420 108 980 98 1440 32"
              stroke="#D4AF37"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
          )}
        </svg>
      )}

      {variant === 'double' && (
        <svg
          viewBox="0 0 1440 104"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-18 lg:h-22"
        >
          <path
            d="M0 78C240 22 520 16 820 56C1060 88 1260 80 1440 36V104H0V78Z"
            fill="#D4AF37"
            fillOpacity="0.1"
          />
          <path
            d="M0 64C300 98 620 86 940 42C1160 12 1320 18 1440 48V104H0V64Z"
            fill={bottomColor}
          />
          {goldAccent && (
            <path
              d="M0 64C300 98 620 86 940 42C1160 12 1320 18 1440 48"
              stroke="#D4AF37"
              strokeOpacity="0.48"
              strokeWidth="1.5"
            />
          )}
        </svg>
      )}
    </div>
  )
}

/**
 * Subtle organic curve filigree overlay for section backdrops.
 */
export const CurveTextureBackdrop: React.FC<{
  tone?: 'light' | 'dark'
  className?: string
}> = ({ tone = 'light', className = '' }) => {
  const stroke = tone === 'dark' ? '#D4AF37' : '#D4AF37'
  const secondaryStroke = tone === 'dark' ? '#FFFFFF' : '#1E3A8A'

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none absolute inset-0 h-full w-full ${className}`}
    >
      <path
        d="M-80 140C240 40 520 260 860 180C1140 114 1320 40 1520 120"
        stroke={stroke}
        strokeOpacity={tone === 'dark' ? '0.16' : '0.22'}
        strokeWidth="1.25"
      />
      <path
        d="M-80 195C260 95 540 315 880 235C1160 169 1340 95 1520 175"
        stroke={secondaryStroke}
        strokeOpacity={tone === 'dark' ? '0.07' : '0.06'}
        strokeWidth="1"
      />
      <path
        d="M-60 470C300 370 620 550 980 440C1210 370 1370 390 1520 450"
        stroke={stroke}
        strokeOpacity={tone === 'dark' ? '0.14' : '0.18'}
        strokeWidth="1.25"
      />
    </svg>
  )
}
