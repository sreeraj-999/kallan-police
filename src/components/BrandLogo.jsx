export default function BrandLogo({ size = 'md', className = '' }) {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'lg'
      ? 'w-20 h-20 sm:w-24 sm:h-24'
      : 'w-14 h-14';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${dimensions} ${className}`}>
      {size !== 'sm' && (
        <div className="pointer-events-none absolute inset-0 rounded-full bg-amber-400/25 blur-xl" />
      )}
      <svg
        viewBox="0 0 120 120"
        className="relative w-full h-full drop-shadow-lg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kpGoldBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="kpPoliceSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="kpKallanSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#27272a" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
          <clipPath id="kpShieldClip">
            <path d="M60 18 L98 31 V62 C98 84 81 99 60 107 C39 99 22 84 22 62 V31 Z" />
          </clipPath>
        </defs>

        {/* Outer Crest Medallion */}
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="#090f1d"
          stroke="url(#kpGoldBorder)"
          strokeWidth="3"
        />

        {/* Top Crown */}
        <path
          d="M44 21 L47 10 L54 16 L60 7 L66 16 L73 10 L76 21 Z"
          fill="url(#kpGoldBorder)"
          stroke="#fef9c3"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Split Shield: Left Police / Right Kallan */}
        <g clipPath="url(#kpShieldClip)">
          <polygon points="18,16 66,16 54,112 18,112" fill="url(#kpPoliceSide)" />
          <polygon points="66,16 102,16 102,112 54,112" fill="url(#kpKallanSide)" />

          {/* Diagonal Gold Divider */}
          <line
            x1="66"
            y1="16"
            x2="54"
            y2="112"
            stroke="url(#kpGoldBorder)"
            strokeWidth="3"
          />

          {/* Left: Police Star */}
          <polygon
            points="40,46 43,54 51,54 45,59 47,67 40,62 33,67 35,59 29,54 37,54"
            fill="#fbbf24"
            stroke="#fef3c7"
            strokeWidth="1"
          />

          {/* Right: Kallan Mask & Eye */}
          <path
            d="M64 52 C68 48, 82 48, 90 53 L88 64 C82 68, 69 67, 63 62 Z"
            fill="#09090b"
            stroke="#ef4444"
            strokeWidth="1.8"
          />
          <ellipse cx="77" cy="57.5" rx="5.5" ry="2.8" fill="#fef2f2" />
          <circle cx="77.5" cy="57.5" r="1.5" fill="#18181b" />
        </g>

        {/* Shield Gold Frame */}
        <path
          d="M60 18 L98 31 V62 C98 84 81 99 60 107 C39 99 22 84 22 62 V31 Z"
          fill="none"
          stroke="url(#kpGoldBorder)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
