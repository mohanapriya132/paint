// Lightweight inline icon set — no external icon library required.
// Each icon accepts a `className` prop so callers control size & color via Tailwind.

export const IconMenu = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const IconClose = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const IconSearch = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M20 20l-4.2-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const IconUser = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.8" />
    <path d="M4.8 19.5c1.4-3.2 4-4.8 7.2-4.8s5.8 1.6 7.2 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const IconCart = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3.5 4.5h2l1.6 10.4a2 2 0 002 1.7h8.2a2 2 0 001.96-1.6l1.24-6.4H6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9.5" cy="20" r="1.3" fill="currentColor" />
    <circle cx="17" cy="20" r="1.3" fill="currentColor" />
  </svg>
)

export const IconStar = ({ className = 'w-4 h-4', filled = true }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'}>
    <path
      d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5z"
      stroke="currentColor"
      strokeWidth={filled ? '0' : '1.5'}
      strokeLinejoin="round"
    />
  </svg>
)

export const IconArrowRight = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IconDroplet = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3.2s6.4 7 6.4 11.2a6.4 6.4 0 11-12.8 0C5.6 10.2 12 3.2 12 3.2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
)

export const IconWall = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3.5" y="4.5" width="7.2" height="6.2" rx="0.6" stroke="currentColor" strokeWidth="1.6" />
    <rect x="13.3" y="4.5" width="7.2" height="6.2" rx="0.6" stroke="currentColor" strokeWidth="1.6" />
    <rect x="3.5" y="13.3" width="7.2" height="6.2" rx="0.6" stroke="currentColor" strokeWidth="1.6" />
    <rect x="13.3" y="13.3" width="7.2" height="6.2" rx="0.6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const IconHouse = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 11.5L12 4l8 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 10.5V19a1 1 0 001 1h10a1 1 0 001-1v-8.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
)

export const IconChair = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6.5 4v8.5M17.5 4v16M6.5 12.5h11M5 20l1.5-7.5M19 20l-1.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const IconGate = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4 20V6l4 3V6l4 3V6l4 3V6l4 3v11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M4 20h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const IconRoller = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3.5" y="5" width="13" height="5.5" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12.5 10.5v3M12.5 13.5h4.5v3.5M17 17v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IconShield = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3.5l7 2.6v6c0 4.6-3 7.6-7 8.9-4-1.3-7-4.3-7-8.9v-6l7-2.6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IconLeaf = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M5 19c8.5 0 14-5.5 14-14C10.5 5 5 10.5 5 19z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M6 18c3.5-4 6-7 12-12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const IconTruck = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M2.5 6.5h11v9h-11z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M13.5 10h3.6L20.5 13v2.5h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="6.5" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="16.5" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export const IconMail = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const IconInstagram = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="16.6" cy="7.4" r="1" fill="currentColor" />
  </svg>
)

export const IconFacebook = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M14.5 8.5h2V5.7h-2.3c-2.1 0-3.4 1.4-3.4 3.6v1.7H8.7v3h2.1V21h3V14h2.3l.4-3h-2.7V9.4c0-.6.3-.9 1-.9z"
      fill="currentColor"
    />
  </svg>
)

export const IconPinterest = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M10 18.5c.4-1.6 1-4.2 1.4-5.9m1.9-7c2.6 0 4.3 1.7 4.3 4 0 2.8-1.5 5-3.8 5-1 0-1.8-.5-2.1-1.2 0 0-.5 2-.6 2.4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
)
