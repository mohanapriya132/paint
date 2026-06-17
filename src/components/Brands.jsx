const partners = [
  'NORDIC HOME',
  'URBAN NEST',
  'CASA STUDIO',
  'CRAFT & CO.',
  'CITY HARDWARE',
  'CLAYWORKS',
  'MAISON & CO',
  'BUILD HOUSE',
]

export default function Brands() {
  const loop = [...partners, ...partners]

  return (
    <section id="brands" className="border-y border-ink/10 bg-canvas-dim/60 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
          Stocked at 1,200+ partner stores nationwide
        </p>
      </div>

      <div className="relative mt-8 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas-dim to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas-dim to-transparent sm:w-28" />

        <div className="flex w-max animate-marquee items-center gap-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-2xl font-medium tracking-tight text-ink/35 transition hover:text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
