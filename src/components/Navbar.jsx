import { useState } from 'react'
import { IconMenu, IconClose, IconSearch, IconUser, IconCart } from './Icons'

const navLinks = [
  { label: 'Categories', href: '#categories' },
  { label: 'Bestsellers', href: '#products' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Stockists', href: '#brands' },
  { label: 'Offers', href: '#offer' },
]

const LogoMark = () => (
  <span className="relative flex h-9 w-9 items-center justify-center">
    <span className="absolute h-5 w-5 rounded-full bg-vermilion" />
    <span className="absolute right-0 top-0 h-4 w-4 rounded-full bg-ochre" />
    <span className="absolute bottom-0 left-0 h-4 w-4 rounded-full bg-teal" />
  </span>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-canvas/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3">
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              PIGMENT
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
              Premium Paints
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-body text-sm font-medium text-ink/70 transition hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink sm:flex"
          >
            <IconSearch />
          </button>
          <button
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink sm:flex"
          >
            <IconUser />
          </button>
          <button
            aria-label="Cart, 3 items"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink"
          >
            <IconCart />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-vermilion font-mono text-[10px] font-semibold text-canvas">
              3
            </span>
          </button>
          <a
            href="#products"
            className="ml-2 hidden rounded-full bg-ink px-5 py-2.5 font-body text-sm font-semibold text-canvas transition hover:bg-vermilion lg:inline-block"
          >
            Get Color Consult
          </a>

          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink/10 bg-canvas px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col divide-y divide-ink/10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-body text-base font-medium text-ink/80"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#products"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-ink px-5 py-3 text-center font-body text-sm font-semibold text-canvas"
          >
            Get Color Consult
          </a>
        </div>
      )}
    </header>
  )
}
