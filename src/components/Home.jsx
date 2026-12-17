import { useEffect, useState } from 'react'
import Catalogue from './Catalogue.jsx'
import { BATCH, findProduct } from '../data/products.js'

const START_TEMP = 20
const FINAL_TEMP = 1240
const TEMP_SPAN = FINAL_TEMP - START_TEMP
const COUNT_DURATION = 1900
const numberFormat = new Intl.NumberFormat('en-US')

const HERO_PIECES = {
  vase: findProduct('tall-vase'),
  mug: findProduct('morning-mug-no-2'),
  bowl: findProduct('low-bowl'),
  planter: findProduct('herb-pot'),
}

function HeroPhoto({ piece, kind, priority = false }) {
  if (!piece || !piece.image) return null
  return (
    <figure className={`hero-vessels__piece hero-vessels__piece--${kind}`}>
      <img
        src={piece.image}
        alt={`${piece.name}, ${piece.glazeName} glaze`}
        width="1024"
        height="1024"
        loading="eager"
        fetchPriority={priority ? 'high' : undefined}
      />
    </figure>
  )
}

const STEPS = [
  {
    num: '01',
    title: 'Throw on Tuesday',
    text: 'Clay is wedged the night before. Each piece is weighed, thrown on the wheel and left on the shelf with a batch tag while it stiffens.',
  },
  {
    num: '02',
    title: 'Trim and glaze on Thursday',
    text: 'Feet are turned, handles are pulled and glazes are mixed by eye. Every piece is dipped or poured, then wiped at the foot so it will not stick to the kiln shelf.',
  },
  {
    num: '03',
    title: 'Fire on Friday',
    text: 'The kiln is loaded before eight and reaches 1,240°C by evening. Thirty minutes at temperature, then the lid stays shut until Saturday morning.',
  },
]

const SCHEDULE = [
  {
    stage: 'Candling',
    clock: '08:00–10:00',
    target: '20 → 200°C',
    note: 'Burners low; the ware dries slowly.',
  },
  {
    stage: 'Body warm',
    clock: '10:00–14:00',
    target: '200 → 600°C',
    note: 'Quartz changes; the kiln breathes.',
  },
  {
    stage: 'Ramp',
    clock: '14:00–18:30',
    target: '600 → 1,180°C',
    note: 'Steady climb at about 130°C an hour.',
  },
  {
    stage: 'Glaze melt',
    clock: '18:30–20:30',
    target: '1,180 → 1,240°C',
    note: 'Glazes flow; ash breaks on the edges.',
  },
  {
    stage: 'Soak',
    clock: '20:30–21:00',
    target: '1,240°C',
    note: 'Thirty minutes for the batch to settle.',
  },
  {
    stage: 'Cool',
    clock: '21:00–08:00',
    target: '1,240 → 60°C',
    note: 'Lid stays shut until Saturday morning.',
  },
]

const JOURNAL = [
  {
    date: '2026-12-13',
    displayDate: '13 December 2026',
    title: 'Batch 214 is on the shelf',
    text: 'Twelve pieces came through the kiln on Saturday. The ash over iron mugs ran a little further down the shoulder than last time; I left them as they are.',
  },
  {
    date: '2026-11-27',
    displayDate: '27 November 2026',
    title: 'A note on pulled handles',
    text: 'Pulled handles are never quite the same twice. The new mugs leave room for three fingers and a thumb, which is the whole point of a handle.',
  },
  {
    date: '2026-11-08',
    displayDate: '8 November 2026',
    title: 'What stays in the studio',
    text: 'If a rim is off by a millimetre or a foot sits unevenly, the piece stays here. What goes on the shelf is what I would keep at my own table.',
  },
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function KilnReadout() {
  const [temp, setTemp] = useState(() =>
    prefersReducedMotion() ? FINAL_TEMP : START_TEMP,
  )

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined
    }

    let frame = 0
    const started = performance.now()

    const tick = (now) => {
      const t = Math.min(1, (now - started) / COUNT_DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setTemp(Math.round(START_TEMP + TEMP_SPAN * eased))

      if (t < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const progress = Math.min(1, Math.max(0, (temp - START_TEMP) / TEMP_SPAN))

  return (
    <div
      className="kiln-readout"
      role="group"
      aria-label="Kiln 03, last firing reached 1,240 degrees Celsius"
    >
      <div className="kiln-readout__row">
        <span className="kiln-readout__label index-label">
          Kiln 03 · last firing
        </span>
        <span className="kiln-readout__value" aria-hidden="true">
          {numberFormat.format(temp)}°C
        </span>
      </div>
      <div className="kiln-readout__track" aria-hidden="true">
        <span
          className="kiln-readout__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <p className="kiln-readout__note">
        Held for thirty minutes, then cooled overnight.
      </p>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <KilnReadout />
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">Stoneware, still</span>{' '}
            <span className="hero__line">warm from the kiln.</span>
          </h1>
          <p className="hero__lead">
            Mugs, bowls, plates, vases and planters, thrown by hand in small
            batches at our Warsaw studio. Batch 214 came out of the kiln on
            Saturday: twelve pieces are on the shelf now.
          </p>
          <a className="hero__cta text-link" href="#shop">
            Browse batch 214{' '}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="hero__visual">
          <div className="hero-vessels">
            <p className="hero-vessels__tag index-label">
              Shelf 02 · {BATCH}
            </p>
            <div className="hero-vessels__stage">
              <div className="hero-vessels__tier hero-vessels__tier--upper">
                <HeroPhoto piece={HERO_PIECES.vase} kind="vase" priority />
                <HeroPhoto piece={HERO_PIECES.mug} kind="mug" />
              </div>
              <div className="hero-vessels__tier hero-vessels__tier--lower">
                <HeroPhoto piece={HERO_PIECES.bowl} kind="bowl" />
                <HeroPhoto piece={HERO_PIECES.planter} kind="planter" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BatchProcess() {
  return (
    <section id="batches" className="batch-section" aria-labelledby="batches-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="batches-title">How a batch is made</h2>
          <p className="section-head__aside">
            One wheel, one kiln, one week of work. The rhythm stays much the
            same from batch to batch, which is how we notice what the glaze
            does.
          </p>
        </div>
        <ol className="steps">
          {STEPS.map((step) => (
            <li className="step" key={step.num}>
              <span className="step__num" aria-hidden="true">
                {step.num}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function StudioNote() {
  return (
    <section id="studio" className="studio-section" aria-labelledby="studio-title">
      <div className="wrap studio__grid">
        <div className="studio__note">
          <h2 id="studio-title">Studio note</h2>
          <p className="studio__sub">Thrown on Tuesdays, fired on Fridays.</p>
          <p className="studio__body">
            Terra Kiln is a one-wheel studio in Warsaw. Clay is wedged on
            Monday, thrown on Tuesday, trimmed and glazed on Thursday, and fired
            on Friday. Every piece passes through the same pair of hands.
          </p>
          <p className="studio__body">
            Batches stay small on purpose. {BATCH} is twelve pieces: enough to
            fill one kiln shelf without crowding it, and to notice when a glaze
            runs somewhere new.
          </p>
        </div>

        <div className="studio__schedule">
          <div className="schedule__head">
            <h3>Firing schedule, {BATCH}</h3>
            <p className="schedule__meta">Kiln 03 · 1,240°C · 12 pieces</p>
          </div>
          <div
            className="table-wrap"
            role="region"
            aria-label="Firing schedule for Batch 214, scrollable on small screens"
            tabIndex={0}
          >
            <table className="firing-table">
              <caption className="sr-only">
                Firing schedule for Batch 214 in Kiln 03, from loading at 08:00
                on Friday to unloading at 08:00 on Saturday.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">Clock</th>
                  <th scope="col">Target</th>
                  <th scope="col">Note</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((row) => (
                  <tr key={row.stage}>
                    <td>{row.stage}</td>
                    <td>{row.clock}</td>
                    <td>{row.target}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

function Journal() {
  return (
    <section id="journal" className="journal-section" aria-labelledby="journal-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="journal-title">Journal</h2>
          <p className="section-head__aside">
            Notes from the notebook: what came out of the kiln, what changed,
            and what stayed behind in the studio.
          </p>
        </div>
        <div className="journal-list">
          {JOURNAL.map((entry) => (
            <article className="journal-entry" key={entry.date}>
              <time className="journal-entry__date" dateTime={entry.date}>
                {entry.displayDate}
              </time>
              <h3 className="journal-entry__title">{entry.title}</h3>
              <p className="journal-entry__text">{entry.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home({ onOpenProduct }) {
  return (
    <>
      <Hero />
      <Catalogue onOpenProduct={onOpenProduct} />
      <BatchProcess />
      <StudioNote />
      <Journal />
    </>
  )
}
