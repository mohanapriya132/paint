import { products } from '../data/products'
import PaintCan from './PaintCan'
import { IconStar, IconCart } from './Icons'

const badgeStyle = {
  ochre: 'bg-ochre text-ink',
  teal: 'bg-teal text-canvas',
  vermilion: 'bg-vermilion text-canvas',
  cobalt: 'bg-cobalt text-canvas',
}

const softBg = {
  ochre: 'bg-ochre/10',
  teal: 'bg-teal/10',
  vermilion: 'bg-vermilion/10',
  cobalt: 'bg-cobalt/10',
}

const hoverBtn = {
  ochre: 'hover:bg-ochre',
  teal: 'hover:bg-teal',
  vermilion: 'hover:bg-vermilion',
  cobalt: 'hover:bg-cobalt',
}

function Stars({ rating }) {
  const full = Math.round(rating)
  return (
    <div className="flex items-center gap-0.5 text-ochre">
      {[1, 2, 3, 4, 5].map((i) => (
        <IconStar key={i} filled={i <= full} className="h-3.5 w-3.5" />
      ))}
    </div>
  )
}

export default function Products() {
  return (
    <section id="products" className="bg-canvas-dim/60 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
              Most loved
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Bestselling premium paints.
            </h2>
          </div>
          <a
            href="#offer"
            className="font-body text-sm font-semibold text-ink/70 underline-offset-4 hover:text-ink hover:underline"
          >
            View all 84 finishes →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col rounded-2xl border border-ink/5 bg-canvas p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <div
                className={`relative mb-5 flex h-44 items-center justify-center rounded-xl ${softBg[p.accent]}`}
              >
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide ${badgeStyle[p.accent]}`}
                >
                  {p.badge}
                </span>
                <PaintCan hex={p.hex} className="h-32 w-32 drop-shadow-sm" />
              </div>

              <p className="font-mono text-[11px] uppercase tracking-wide text-ink/40">
                {p.tagline}
              </p>
              <h3 className="mt-1 font-display text-lg font-medium text-ink">{p.name}</h3>
              <p className="font-mono text-[11px] text-ink/40">{p.code}</p>

              <div className="mt-3 flex items-center gap-1.5">
                {p.shades.map((shade) => (
                  <span
                    key={shade}
                    className="h-5 w-5 rounded-full ring-1 ring-ink/10"
                    style={{ backgroundColor: shade }}
                  />
                ))}
                <span className="ml-1 font-mono text-[10px] text-ink/40">+16</span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Stars rating={p.rating} />
                <span className="font-body text-xs text-ink/50">
                  {p.rating} ({p.reviews})
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-xl font-semibold text-ink">₹{p.price}</span>
                <span className="font-body text-sm text-ink/40 line-through">
                  ₹{p.originalPrice}
                </span>
                <span className="font-mono text-[11px] font-semibold text-teal">/ 1L</span>
              </div>

              <button
                className={`mt-5 flex items-center justify-center gap-2 rounded-full bg-ink py-2.5 font-body text-sm font-semibold text-canvas transition ${hoverBtn[p.accent]}`}
              >
                <IconCart className="h-4 w-4" />
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
