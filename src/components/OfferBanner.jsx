import { useEffect, useState } from 'react'

function getTimeLeft(deadline) {
  const diff = Math.max(0, deadline.getTime() - Date.now())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return { days, hours, minutes, seconds }
}

export default function OfferBanner() {
  const [deadline] = useState(() => new Date(Date.now() + 4 * 86400000 + 9 * 3600000))
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadline))

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(deadline)), 1000)
    return () => clearInterval(id)
  }, [deadline])

  const blocks = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Mins' },
    { value: timeLeft.seconds, label: 'Secs' },
  ]

  return (
    <section id="offer" className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-vermilion to-vermilion-dark p-10 sm:p-14">
        {/* diagonal stripe texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, #FAF7F0 0px, #FAF7F0 2px, transparent 2px, transparent 22px)',
          }}
        />
        <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-ochre/30 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-canvas/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-canvas">
              Limited-time
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-tight text-canvas sm:text-4xl">
              Monsoon Color Refresh — up to 40% off waterproof finishes.
            </h2>
            <p className="mt-3 max-w-md text-balance font-body text-sm leading-relaxed text-canvas/85 sm:text-base">
              Seal out seepage before the season turns. Offer applies to all
              exterior and waterproofing shades, while stocks last.
            </p>
            <a
              href="#products"
              className="mt-7 inline-block rounded-full bg-canvas px-7 py-3.5 font-body text-sm font-semibold text-ink transition hover:bg-ink hover:text-canvas"
            >
              Claim the Offer
            </a>
          </div>

          <div className="flex gap-3">
            {blocks.map((b) => (
              <div
                key={b.label}
                className="flex w-16 flex-col items-center rounded-2xl bg-ink/20 py-3 backdrop-blur"
              >
                <span className="font-display text-2xl font-semibold text-canvas">
                  {String(b.value).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wide text-canvas/70">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
