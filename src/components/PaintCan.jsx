export default function PaintCan({ hex = '#E2502C', className = 'h-full w-full' }) {
  return (
    <svg viewBox="0 0 160 180" className={className} role="img" aria-label="Paint tin illustration">
      {/* handle */}
      <path
        d="M48 38 C48 14 112 14 112 38"
        stroke="#27242B"
        strokeOpacity="0.3"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* lid */}
      <ellipse cx="80" cy="46" rx="54" ry="14" fill={hex} opacity="0.88" />
      <rect x="26" y="44" width="108" height="14" fill={hex} opacity="0.88" />

      {/* body */}
      <rect x="30" y="54" width="100" height="104" rx="10" fill={hex} />
      <rect x="30" y="54" width="100" height="104" rx="10" fill="#ffffff" opacity="0.05" />

      {/* rim */}
      <ellipse
        cx="80"
        cy="58"
        rx="50"
        ry="9"
        fill="none"
        stroke="#27242B"
        strokeOpacity="0.15"
        strokeWidth="2"
      />

      {/* label seal */}
      <circle cx="80" cy="110" r="27" fill="#FAF7F0" opacity="0.92" />
      <circle cx="80" cy="110" r="27" fill="none" stroke={hex} strokeWidth="3" />
      <circle cx="80" cy="110" r="7" fill={hex} />
    </svg>
  )
}
