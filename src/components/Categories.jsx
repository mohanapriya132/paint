import { categories } from '../data/categories'
import {
  IconWall,
  IconHouse,
  IconChair,
  IconGate,
  IconDroplet,
  IconRoller,
  IconArrowRight,
} from './Icons'

const iconMap = {
  wall: IconWall,
  house: IconHouse,
  chair: IconChair,
  gate: IconGate,
  droplet: IconDroplet,
  roller: IconRoller,
}

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
            Shop by space
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Find your finish.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-ink/60">
          Every surface has a different story. Pick where you're painting and
          we'll match the binder, sheen and shade to it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon]
          return (
            <a
              key={cat.id}
              href="#products"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/5 bg-canvas-dim p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl text-canvas ${cat.bg}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-medium text-ink">{cat.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{cat.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-ink/70 transition group-hover:gap-2.5 group-hover:text-ink">
                Shop now
                <IconArrowRight className="h-3.5 w-3.5" />
              </span>

              <span
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.07] ${cat.bg}`}
              />
            </a>
          )
        })}
      </div>
    </section>
  )
}
