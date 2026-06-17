import { reviews } from '../data/reviews'
import { IconStar } from './Icons'

const avatarBg = {
  ochre: 'bg-ochre text-ink',
  teal: 'bg-teal text-canvas',
  vermilion: 'bg-vermilion text-canvas',
  cobalt: 'bg-cobalt text-canvas',
}

const tagBorder = {
  ochre: 'border-ochre/30 text-ochre-dark',
  teal: 'border-teal/30 text-teal-dark',
  vermilion: 'border-vermilion/30 text-vermilion-dark',
  cobalt: 'border-cobalt/30 text-cobalt-dark',
}

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="mb-12 max-w-xl">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt">
          Voices from the wall
        </span>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Loved by 24,000+ homeowners.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r) => (
          <figure
            key={r.id}
            className="flex flex-col justify-between rounded-2xl border border-ink/5 bg-canvas p-6 shadow-card"
          >
            <div>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <IconStar key={i} filled={i <= r.rating} className="h-3.5 w-3.5 text-ochre" />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-base leading-snug text-ink/85">
                "{r.quote}"
              </blockquote>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-semibold ${avatarBg[r.accent]}`}
                >
                  {r.initials}
                </span>
                <div>
                  <figcaption className="font-body text-sm font-semibold text-ink">
                    {r.name}
                  </figcaption>
                  <p className="font-body text-xs text-ink/50">{r.role}</p>
                </div>
              </div>
              <span
                className={`mt-4 inline-block rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${tagBorder[r.accent]}`}
              >
                {r.shade}
              </span>
            </div>
          </figure>
        ))}
      </div>
    </section>
  )
}
