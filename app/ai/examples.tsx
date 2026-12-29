'use client'
import { useState } from 'react'
import s from './services.module.css'

const examples = ['Catering', 'Interiors', 'Property']
const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')
const details = [
  ['Floor plan', 'your floor plan'],
  ['Budget', 'your approximate budget'],
  ['Move-in date', 'your target move-in date'],
]
const list = new Intl.ListFormat('en-IN', { type: 'conjunction' })

export function Examples() {
  const [example, select] = useState(0)
  const [guests, count] = useState(80)
  const [chaat, addChaat] = useState(true)
  const [received, mark] = useState([true, false, false])
  const [tap, setTap] = useState('Leaking')
  const [paint, setPaint] = useState(false)
  const rate = chaat ? 550 : 450
  const missing = details.filter((_, i) => !received[i]).map((d) => d[1])
  const reply = missing.length
    ? 'Could you also share ' +
      list.format(missing) +
      ' so we can prepare for the visit?'
    : 'We have the details we need. Which day works for a site visit?'
  const repairs = [
    tap === 'Leaking' && 'repair the leaking kitchen tap',
    paint && 'touch up the bedroom paint',
  ].filter((x): x is string => typeof x === 'string')
  const update = [
    'I visited Flat 3B today.',
    tap === 'Repaired' && 'The kitchen tap has been repaired.',
    repairs.length
      ? 'We need to ' + list.format(repairs) + '. Shall I get an estimate?'
      : 'No further repairs came up on this check.',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={s.demo} aria-label="Interactive examples">
      <div className={s.row}>
        <h2>Try an example</h2>
        <span className={s.label}>Sample data</span>
      </div>
      <div className={s.choose} role="group" aria-label="Choose an industry">
        {examples.map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={i === example}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {example === 0 ? (
        <div>
          <p>
            Change the guest count or add a live counter to revise the quote.
          </p>
          <label className={s.row} htmlFor="guests">
            Lunch at ₹450 per guest <strong>{guests} guests</strong>
          </label>
          <input
            type="range"
            min={10}
            max={300}
            step={5}
            id="guests"
            value={guests}
            aria-valuetext={guests + ' guests'}
            onChange={(e) => count(Number(e.target.value))}
          />
          <label>
            <input
              type="checkbox"
              checked={chaat}
              onChange={(e) => addChaat(e.target.checked)}
            />{' '}
            Live chaat counter (+₹100 per guest)
          </label>
        </div>
      ) : example === 1 ? (
        <div>
          <p>
            Tick what the homeowner has sent. The reply asks for anything still
            missing.
          </p>
          {details.map(([label], i) => (
            <label key={label}>
              <input
                type="checkbox"
                checked={received[i]}
                onChange={() =>
                  mark(received.map((v, j) => (i === j ? !v : v)))
                }
              />
              {label}
            </label>
          ))}
        </div>
      ) : (
        <div>
          <p>Change the inspection notes to draft a message for the owner.</p>
          <label className={s.row}>
            Kitchen tap
            <select value={tap} onChange={(e) => setTap(e.target.value)}>
              <option>Leaking</option>
              <option>Repaired</option>
              <option>Working</option>
            </select>
          </label>
          <label>
            <input
              type="checkbox"
              checked={paint}
              onChange={(e) => setPaint(e.target.checked)}
            />{' '}
            Bedroom paint needs a touch-up
          </label>
        </div>
      )}
      <div className={s.result} aria-live="polite" aria-atomic="true">
        {example === 0 ? (
          <div className={s.row}>
            <div>
              <span className={s.label}>Revised quote</span>
              <small>
                {guests} × {rupees(rate)} per guest
              </small>
            </div>
            <strong>{rupees(guests * rate)}</strong>
          </div>
        ) : (
          <>
            <span className={s.label}>
              {example === 1 ? 'Draft reply' : 'Owner update'}
            </span>
            <p>
              {example === 1 ? 'Thanks for your enquiry. ' + reply : update}
            </p>
          </>
        )}
      </div>
      <small>
        These examples use simple rules in your browser. No messages are sent.
      </small>
    </section>
  )
}
