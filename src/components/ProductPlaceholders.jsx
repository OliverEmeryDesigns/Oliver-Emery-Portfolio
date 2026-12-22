export function SpeakerPlaceholder() {
  return (
    <svg className="placeholder-svg placeholder-svg--speaker" viewBox="0 0 240 280" aria-hidden="true">
      <defs>
        <linearGradient id="spk-shell" x1="0.1" y1="0" x2="0.95" y2="1">
          <stop offset="0%" stopColor="#e5dbd0" />
          <stop offset="42%" stopColor="#cec3b6" />
          <stop offset="78%" stopColor="#b0a497" />
          <stop offset="100%" stopColor="#8d8175" />
        </linearGradient>
        <linearGradient id="spk-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ece4da" />
          <stop offset="100%" stopColor="#c5bab0" />
        </linearGradient>
        <linearGradient id="spk-recess" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#262629" />
          <stop offset="100%" stopColor="#434348" />
        </linearGradient>
        <pattern id="spk-perf" width="7.5" height="7.5" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.25" fill="#4f463e" opacity="0.65" />
        </pattern>
        <clipPath id="spk-body-clip">
          <rect x="52" y="34" width="136" height="202" rx="34" />
        </clipPath>
      </defs>

      <g transform="rotate(-11 120 140)">
        {/* Outer cylindrical shell */}
        <rect x="52" y="34" width="136" height="202" rx="34" fill="url(#spk-shell)" />
        {/* Perforation grille */}
        <rect x="60" y="54" width="120" height="164" rx="18" fill="url(#spk-perf)" clipPath="url(#spk-body-clip)" />
        {/* Subtle studio rim light on left edge */}
        <rect
          x="52"
          y="34"
          width="136"
          height="202"
          rx="34"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        {/* Top cap bevel */}
        <ellipse cx="120" cy="40" rx="54" ry="12" fill="url(#spk-top)" opacity="0.85" />
        {/* Angled dark acoustic triangle recess */}
        <polygon points="84,56 172,56 172,148" fill="url(#spk-recess)" />
        <polygon
          points="84,56 172,56 172,148"
          fill="none"
          stroke="#19191b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Inner highlight on recess bevel */}
        <line x1="86" y1="58" x2="170" y2="144" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function NourikaPlaceholder() {
  return (
    <svg className="placeholder-svg placeholder-svg--device" viewBox="0 0 300 240" aria-hidden="true">
      <defs>
        <linearGradient id="nou-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9c93b8" />
          <stop offset="55%" stopColor="#7c7399" />
          <stop offset="100%" stopColor="#585073" />
        </linearGradient>
        <linearGradient id="nou-bezel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#353147" />
          <stop offset="100%" stopColor="#201e2b" />
        </linearGradient>
        <linearGradient id="nou-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3d4352" />
          <stop offset="100%" stopColor="#262a34" />
        </linearGradient>
      </defs>

      <g transform="rotate(-24 150 120)">
        {/* Thick 3D side chassis edge */}
        <rect x="44" y="42" width="212" height="162" rx="26" fill="#2a2736" />
        <rect x="44" y="42" width="212" height="162" rx="26" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />

        {/* Main faceplate */}
        <rect x="48" y="34" width="206" height="156" rx="24" fill="url(#nou-bezel)" />
        {/* Lavender top header band */}
        <path
          d="M72 34 H230 A24 24 0 0 1 254 58 V82 H48 V58 A24 24 0 0 1 72 34 Z"
          fill="url(#nou-body)"
        />

        {/* Medical cross emblem */}
        <g transform="translate(76 58)" fill="#f3f1f8">
          <rect x="-8" y="-3" width="16" height="6" rx="1.5" />
          <rect x="-3" y="-8" width="6" height="16" rx="1.5" />
        </g>

        {/* NOURIXA wordmark */}
        <text
          x="102"
          y="63"
          fill="#f4f2f9"
          fontSize="14.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="2.4"
        >
          NOURIXA
        </text>

        {/* Screen bezel + glass display */}
        <rect x="58" y="90" width="154" height="88" rx="8" fill="url(#nou-screen)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        {/* Subtle glass reflection */}
        <polygon points="58,90 142,90 98,178 58,178" fill="rgba(255,255,255,0.04)" />

        {/* Telemetry UI inside screen */}
        <circle cx="102" cy="130" r="18" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" />
        <path d="M102 112 A18 18 0 1 1 86 138" fill="none" stroke="#e4e8f0" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="102" cy="130" r="4" fill="#d8deea" />

        <rect x="134" y="114" width="62" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
        <rect x="134" y="126" width="44" height="4" rx="2" fill="rgba(255,255,255,0.24)" />
        <rect x="134" y="138" width="54" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
        <rect x="134" y="154" width="26" height="10" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="166" y="154" width="26" height="10" rx="3" fill="rgba(255,255,255,0.12)" />

        {/* Three tactile physical buttons on the right */}
        <g fill="#d9d4e6" stroke="#8f88a8" strokeWidth="0.8">
          <rect x="220" y="92" width="26" height="24" rx="5" />
          <rect x="220" y="122" width="26" height="24" rx="5" />
          <rect x="220" y="152" width="26" height="24" rx="5" />
        </g>
        <g stroke="#564e70" strokeWidth="1.3" fill="none" strokeLinecap="round">
          <circle cx="233" cy="104" r="4" />
          <path d="M229 134 H237 M233 130 V138" />
          <path d="M229 164 H237" />
        </g>
      </g>
    </svg>
  );
}

export function OutdoorPlaceholder() {
  return (
    <svg className="placeholder-svg placeholder-svg--outdoor" viewBox="0 0 240 260" aria-hidden="true">
      <defs>
        <linearGradient id="out-shell" x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#35353a" />
          <stop offset="45%" stopColor="#1f1f22" />
          <stop offset="85%" stopColor="#141416" />
          <stop offset="100%" stopColor="#0d0d0f" />
        </linearGradient>
        <linearGradient id="out-facet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <clipPath id="out-clip">
          <path d="M72 44 L148 34 L182 64 L186 184 L152 222 L84 224 L54 188 L56 76 Z" />
        </clipPath>
      </defs>

      <g transform="rotate(-14 120 130)">
        {/* Faceted matte-black body */}
        <path
          d="M72 44 L148 34 L182 64 L186 184 L152 222 L84 224 L54 188 L56 76 Z"
          fill="url(#out-shell)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Subtle left facet highlight */}
        <polygon points="72,44 116,40 104,222 84,224 54,188 56,76" fill="url(#out-facet)" />

        {/* Crisp white topographic contour lines */}
        <g
          clipPath="url(#out-clip)"
          fill="none"
          stroke="rgba(244, 244, 242, 0.72)"
          strokeWidth="1.35"
          strokeLinecap="round"
        >
          <path d="M48 92 C78 78, 104 68, 132 82 C158 95, 172 78, 194 74" />
          <path d="M46 114 C74 102, 98 92, 126 108 C154 124, 172 104, 196 102" />
          <path d="M46 138 C76 124, 104 118, 128 136 C152 154, 174 134, 196 132" />
          <path d="M48 164 C78 152, 110 144, 134 162 C156 178, 176 164, 196 158" />
          <path d="M56 190 C84 180, 116 174, 140 188 C162 200, 178 188, 194 184" />
          <ellipse cx="114" cy="126" rx="18" ry="11" strokeOpacity="0.65" />
          <ellipse cx="148" cy="158" rx="14" ry="8" strokeOpacity="0.55" />
        </g>
      </g>
    </svg>
  );
}

export function PlaceholderByType({ type }) {
  if (type === 'nourika') return <NourikaPlaceholder />;
  if (type === 'outdoor') return <OutdoorPlaceholder />;
  return <SpeakerPlaceholder />;
}
