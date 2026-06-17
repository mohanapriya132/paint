import { IconArrowRight } from './Icons'

const swatches = [
  { name: 'Whispering Sage', code: 'PG-512', hex: '#8AA17E', rotate: -16, x: -88, y: 18, z: 10 },
  { name: 'Molten Ochre', code: 'PG-204', hex: '#E8A33D', rotate: -6, x: -28, y: -18, z: 20 },
  { name: 'Ink Drop', code: 'PG-900', hex: '#27242B', rotate: 3, x: 32, y: 22, z: 40, float: true },
  { name: 'Vermilion Bloom', code: 'PG-331', hex: '#E2502C', rotate: 13, x: 92, y: -10, z: 20 },
  { name: 'Harbor Teal', code: 'PG-118', hex: '#1F8A82', rotate: 23, x: 150, y: 28, z: 10 },
]

const stats = [
  { value: '120+', label: 'Studio-mixed shades' },
  { value: '12 yr', label: 'Exterior warranty' },
  { value: '24,000+', label: 'Happy walls' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* ambient color blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-ochre/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-canvas px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
              Premium Interior &amp; Exterior Paints
            </span>
          </div>

          <h1 className="text-balance font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Color that holds
            <br />
            its <span className="italic text-vermilion">promise.</span>
          </h1>

          <p className="mt-6 text-balance font-body text-base leading-relaxed text-ink/65 sm:text-lg">
            Hand-tested pigments, weatherproof binders and 120+ studio-mixed
            shades — engineered for walls, wood and metal that age
            beautifully, not just on day one.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="rounded-full bg-vermilion px-7 py-3.5 font-body text-sm font-semibold text-canvas shadow-lift transition hover:bg-vermilion-dark"
            >
              Shop Paints
            </a>
            <a
              href="#categories"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 font-body text-sm font-semibold text-ink transition hover:border-ink/30"
            >
              Explore 120+ Shades
              <IconArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={i > 0 ? 'border-l border-ink/10 pl-8' : ''}
              >
                <p className="font-display text-2xl font-semibold text-ink">{stat.value}</p>
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: signature swatch-fan visual */}
        <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[440px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.65] sm:scale-90 lg:scale-100">
            {swatches.map((s) => (
              <div
                key={s.code}
                className={`absolute left-1/2 top-1/2 w-36 -translate-x-1/2 -translate-y-1/2 ${
                  s.float ? 'animate-float' : ''
                }`}
                style={{
                  transform: `translate(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px)) rotate(${s.rotate}deg)`,
                  zIndex: s.z,
                  '--tilt': `${s.rotate}deg`,
                }}
              >
                <div className="overflow-hidden rounded-swatch bg-canvas shadow-swatch ring-1 ring-ink/5">
                  <div className="h-28 w-full" style={{ backgroundColor: s.hex }} />
                  <div className="px-3.5 py-3">
                    <p className="font-display text-sm font-medium text-ink">{s.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wide text-ink/40">
                      {s.code}
                    </p>
                  </div>
                </div>
                {s.float && (
                  <span
                    className="absolute left-1/2 top-full mt-1 h-3 w-2 -translate-x-1/2 animate-drip rounded-b-full"
                    style={{ backgroundColor: s.hex }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
