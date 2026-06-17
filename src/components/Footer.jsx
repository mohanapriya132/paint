import { IconMail, IconInstagram, IconFacebook, IconPinterest } from './Icons'

const shopLinks = ['Interior Walls', 'Exterior Walls', 'Wood & Furniture', 'Metal & Railings', 'Waterproofing']
const companyLinks = ['About Pigment', 'The Color Studio', 'Careers', 'Sustainability']
const supportLinks = ['Contact Us', 'Track an Order', 'Shipping & Returns', 'Book a Color Consult']

const LogoDot = () => (
  <span className="relative flex h-8 w-8 items-center justify-center">
    <span className="absolute h-5 w-5 rounded-full bg-vermilion" />
    <span className="absolute right-0 top-0 h-4 w-4 rounded-full bg-ochre" />
    <span className="absolute bottom-0 left-0 h-4 w-4 rounded-full bg-teal" />
  </span>
)

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas">
      {/* Newsletter strip */}
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-canvas/10 pb-12 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-tight">
              Get color inspiration in your inbox.
            </h3>
            <p className="mt-2 max-w-md text-sm text-canvas/60">
              Seasonal palettes, finishing tips and first access to new
              shades — once or twice a month, never more.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-canvas/15 bg-canvas/5 p-1.5 pl-4"
          >
            <IconMail className="h-4 w-4 flex-shrink-0 text-canvas/50" />
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="w-full bg-transparent py-2 text-sm text-canvas placeholder:text-canvas/40 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-shrink-0 rounded-full bg-vermilion px-5 py-2.5 font-body text-sm font-semibold text-canvas transition hover:bg-vermilion-light"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 py-12 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-4 lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <LogoDot />
              <span className="font-display text-lg font-semibold tracking-tight">PIGMENT</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-canvas/55">
              Studio-mixed paints for walls, wood and metal — formulated in
              Chennai, shipped across India, built to outlast the season.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[IconInstagram, IconFacebook, IconPinterest].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-canvas/15 text-canvas/70 transition hover:border-canvas/40 hover:text-canvas"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-canvas/45">
              Shop
            </h4>
            <ul className="mt-4 space-y-3">
              {shopLinks.map((l) => (
                <li key={l}>
                  <a href="#products" className="text-sm text-canvas/70 transition hover:text-canvas">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-canvas/45">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-canvas/70 transition hover:text-canvas">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-canvas/45">
              Support
            </h4>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-canvas/70 transition hover:text-canvas">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-canvas/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-canvas/45 sm:flex-row sm:px-8">
          <p>© 2026 Pigment Paints Co. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="transition hover:text-canvas">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-canvas">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
