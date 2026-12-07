import { Crown, Sparkles, ScrollText, Shield, BadgeCheck, VenetianMask } from 'lucide-react';

export function CharacterIcon({ characterId, className = 'w-5 h-5' }) {
  switch (characterId) {
    case 'RAJA':
      return <Crown className={className} />;
    case 'RANI':
      return <Sparkles className={className} />;
    case 'MANTHRI':
      return <ScrollText className={className} />;
    case 'BADAN':
      return <Shield className={className} />;
    case 'POLICE':
      return <BadgeCheck className={className} />;
    case 'KALLAN':
      return <VenetianMask className={className} />;
    default:
      return <Shield className={className} />;
  }
}

export function CharacterArtwork({ characterId, size = 'md' }) {
  const dimensions =
    size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32'
      : size === 'sm'
      ? 'w-12 h-12'
      : 'w-20 h-20 sm:w-24 sm:h-24';

  if (characterId === 'RAJA') {
    return (
      <div className={`relative flex items-center justify-center ${dimensions}`}>
        <div className="absolute inset-0 rounded-full bg-amber-400/25 blur-md" />
        <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="rajaGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#1e1b18" stroke="url(#rajaGold)" strokeWidth="4" />
          <path
            d="M26 76 L32 42 L48 56 L60 32 L72 56 L88 42 L94 76 Z"
            fill="url(#rajaGold)"
            stroke="#fef3c7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="26" y="78" width="68" height="10" rx="4" fill="url(#rajaGold)" />
          <circle cx="60" cy="29" r="5" fill="#ef4444" stroke="#fef3c7" strokeWidth="1.5" />
          <circle cx="32" cy="39" r="4" fill="#3b82f6" stroke="#fef3c7" strokeWidth="1.5" />
          <circle cx="88" cy="39" r="4" fill="#10b981" stroke="#fef3c7" strokeWidth="1.5" />
          <circle cx="60" cy="65" r="5" fill="#dc2626" />
          <circle cx="43" cy="67" r="3.5" fill="#fef3c7" />
          <circle cx="77" cy="67" r="3.5" fill="#fef3c7" />
        </svg>
      </div>
    );
  }

  if (characterId === 'RANI') {
    return (
      <div className={`relative flex items-center justify-center ${dimensions}`}>
        <div className="absolute inset-0 rounded-full bg-rose-400/25 blur-md" />
        <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="raniRose" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="50%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
            <linearGradient id="raniGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#2a121d" stroke="url(#raniGold)" strokeWidth="4" />
          <path
            d="M28 74 C32 54, 42 48, 48 56 C52 40, 60 32, 60 32 C60 32, 68 40, 72 56 C78 48, 88 54, 92 74 Z"
            fill="url(#raniGold)"
            stroke="#fff1f2"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M30 76 Q60 88 90 76 L86 84 Q60 94 34 84 Z" fill="url(#raniRose)" />
          <polygon points="60,44 66,54 60,64 54,54" fill="url(#raniRose)" stroke="#fff" strokeWidth="1.5" />
          <circle cx="42" cy="62" r="4" fill="#fb7185" stroke="#fff" strokeWidth="1.2" />
          <circle cx="78" cy="62" r="4" fill="#fb7185" stroke="#fff" strokeWidth="1.2" />
          <circle cx="60" cy="29" r="4" fill="#fde047" />
        </svg>
      </div>
    );
  }

  if (characterId === 'MANTHRI') {
    return (
      <div className={`relative flex items-center justify-center ${dimensions}`}>
        <div className="absolute inset-0 rounded-full bg-purple-400/25 blur-md" />
        <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="manthriPurple" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8b4fe" />
              <stop offset="55%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#1b1130" stroke="#c084fc" strokeWidth="4" />
          <rect x="34" y="34" width="52" height="52" rx="10" fill="#fef3c7" stroke="url(#manthriPurple)" strokeWidth="3" />
          <rect x="28" y="30" width="64" height="10" rx="5" fill="url(#manthriPurple)" />
          <rect x="28" y="80" width="64" height="10" rx="5" fill="url(#manthriPurple)" />
          <line x1="44" y1="50" x2="76" y2="50" stroke="#6d28d9" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="44" y1="60" x2="76" y2="60" stroke="#6d28d9" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="44" y1="70" x2="64" y2="70" stroke="#6d28d9" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="76" cy="70" r="6" fill="#f59e0b" />
        </svg>
      </div>
    );
  }

  if (characterId === 'BADAN') {
    return (
      <div className={`relative flex items-center justify-center ${dimensions}`}>
        <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-md" />
        <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="badanGreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#0d241c" stroke="#34d399" strokeWidth="4" />
          <path
            d="M60 26 L88 38 V60 C88 77 74 89 60 95 C46 89 32 77 32 60 V38 Z"
            fill="url(#badanGreen)"
            stroke="#d1fae5"
            strokeWidth="2.5"
          />
          <path
            d="M60 36 L77 44 V59 C77 70 68 79 60 83 C52 79 43 70 43 59 V44 Z"
            fill="#064e3b"
            opacity="0.7"
          />
          <polygon
            points="60,46 64,56 74,56 66,62 69,72 60,66 51,72 54,62 46,56 56,56"
            fill="#fde68a"
          />
        </svg>
      </div>
    );
  }

  if (characterId === 'POLICE') {
    return (
      <div className={`relative flex items-center justify-center ${dimensions}`}>
        <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-md" />
        <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="policeBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#0b1836" stroke="#60a5fa" strokeWidth="4" />
          <path
            d="M60 24 L86 35 L82 65 C80 79 71 89 60 95 C49 89 40 79 38 65 L34 35 Z"
            fill="url(#policeBlue)"
            stroke="#dbeafe"
            strokeWidth="2.5"
          />
          <polygon
            points="60,39 66,53 81,54 69,63 73,77 60,69 47,77 51,63 39,54 54,53"
            fill="#fbbf24"
            stroke="#fef3c7"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  // KALLAN
  return (
    <div className={`relative flex items-center justify-center ${dimensions}`}>
      <div className="absolute inset-0 rounded-full bg-red-500/20 blur-md" />
      <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-md">
        <circle cx="60" cy="60" r="52" fill="#111115" stroke="#52525b" strokeWidth="4" />
        {/* Hat / Hood */}
        <path d="M28 52 Q60 22 92 52 Z" fill="#27272a" stroke="#71717a" strokeWidth="2" />
        <rect x="22" y="48" width="76" height="8" rx="4" fill="#18181b" stroke="#a1a1aa" strokeWidth="1.5" />
        {/* Thief Mask */}
        <path
          d="M28 60 C34 54, 50 54, 60 60 C70 54, 86 54, 92 60 C92 74, 80 82, 68 76 C63 73, 57 73, 52 76 C40 82, 28 74, 28 60 Z"
          fill="#09090b"
          stroke="#ef4444"
          strokeWidth="2"
        />
        {/* Eyes */}
        <ellipse cx="44" cy="66" rx="7" ry="4" fill="#fef2f2" />
        <ellipse cx="76" cy="66" rx="7" ry="4" fill="#fef2f2" />
        <circle cx="45" cy="66" r="2.2" fill="#18181b" />
        <circle cx="75" cy="66" r="2.2" fill="#18181b" />
      </svg>
    </div>
  );
}
