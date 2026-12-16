'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { gtagEvent } from '@/lib/gtag'
import {
  DEFAULT_INPUTS,
  FIELDS,
  REDUCTIONS,
  WORKING_WEEKS,
  calculateSavings,
  normalise,
  type FieldKey,
  type SavingsInputs,
} from '@/lib/automationSavings'
import { toolkitSurfaceClass } from '@/components/home/toolkitSurface'

// The shared .calc-range styles are drawn for a dark surface. These recolour
// only the unfilled track (navy at 15%); the fill and thumb stay navy.
const trackClass =
  '[&::-webkit-slider-runnable-track]:![background:linear-gradient(to_right,#10233F_var(--fill),rgba(16,35,63,0.15)_var(--fill))] [&::-moz-range-track]:!bg-navy/[0.15] [&:focus-visible::-webkit-slider-thumb]:![box-shadow:0_0_0_2px_#F6F3EE,0_0_0_4px_#10233F] [&:focus-visible::-moz-range-thumb]:![box-shadow:0_0_0_2px_#F6F3EE,0_0_0_4px_#10233F]'

/* Counts a figure up or down to its new value over about half a second, so a
   change on a slider is seen as well as read. The first render and anyone who
   prefers reduced motion get the final figure at once. */
function useCountTo(target: number) {
  const [shown, setShown] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (from.current === target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = from.current
    const t0 = performance.now()
    let frame = 0
    const step = (now: number) => {
      const p = reduce ? 1 : Math.min(1, (now - t0) / 500)
      const eased = 1 - Math.pow(1 - p, 3)
      const value = p === 1 ? target : Math.round(start + (target - start) * eased)
      from.current = value
      setShown(value)
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return shown
}

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 })

const controls: {
  key: FieldKey
  label: string
  note: string
  prefix?: string
  suffix?: string
  spoken: (v: number) => string
}[] = [
  {
    key: 'weeklyHours',
    label: 'Total manual hours per week',
    note: 'Combined across the business or team',
    suffix: 'hrs',
    spoken: (v) => `${v} ${v === 1 ? 'hour' : 'hours'} a week`,
  },
  {
    key: 'hourlyCost',
    label: 'Average hourly employment cost',
    note: 'For the people doing that work',
    prefix: '£',
    spoken: (v) => `£${v} an hour`,
  },
]

function Control({
  control,
  value,
  onChange,
}: {
  control: (typeof controls)[number]
  value: number
  onChange: (v: number) => void
}) {
  const id = useId()
  const { min, max, step } = FIELDS[control.key]
  // What is being typed, kept apart from the applied value so that part-typed
  // numbers ("1" on the way to "15") are not rewritten under the cursor.
  const [draft, setDraft] = useState<string | null>(null)

  const commit = () => {
    if (draft !== null && draft.trim() !== '') onChange(normalise(control.key, Number(draft)))
    setDraft(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <label htmlFor={id} className="block text-sm font-medium leading-snug text-ink">
            {control.label}
          </label>
          <p id={`${id}-note`} className="text-xs leading-snug text-secondary">
            {control.note}
          </p>
        </div>
        <span className="flex h-10 w-[5.25rem] shrink-0 items-center rounded-control border border-navy/[0.18] bg-navy/[0.04] px-2.5 text-base text-ink focus-within:border-navy focus-within:ring-2 focus-within:ring-navy/30 md:text-sm">
          {control.prefix && <span aria-hidden="true">{control.prefix}</span>}
          <input
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            step={step}
            value={draft ?? value}
            aria-label={`${control.label}, exact value`}
            onChange={(e) => {
              const text = e.target.value
              setDraft(text)
              const n = Number(text)
              if (text !== '' && normalise(control.key, n) === n) onChange(n)
            }}
            onBlur={commit}
            onKeyDown={(e) => e.key === 'Enter' && commit()}
            className="calc-number h-full w-full min-w-0 bg-transparent text-right font-semibold tabular-nums outline-none"
          />
          {control.suffix && (
            <span aria-hidden="true" className="pl-1 text-xs text-secondary">
              {control.suffix}
            </span>
          )}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={control.spoken(value)}
        aria-describedby={`${id}-note`}
        onChange={(e) => {
          setDraft(null)
          onChange(Number(e.target.value))
        }}
        className={`calc-range ${trackClass}`}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  )
}

/**
 * Self-contained: everything is worked out in the browser and nothing the
 * visitor enters is stored or sent anywhere.
 */
export default function AutomationSavingsCalculator() {
  const [inputs, setInputs] = useState<SavingsInputs>(DEFAULT_INPUTS)
  const { recoveredHours, recoveredValue } = calculateSavings(inputs)
  const tracked = useRef(false)
  const radioName = useId()

  const set = <K extends keyof SavingsInputs>(key: K) => (value: SavingsInputs[K]) => {
    // Once per visit to the page, and without any of the values entered.
    if (!tracked.current && value !== inputs[key]) {
      tracked.current = true
      gtagEvent('calculator_interaction', { calculator: 'automation_savings' })
    }
    setInputs((prev) => ({ ...prev, [key]: value }))
  }

  const shownValue = useCountTo(recoveredValue)
  const shownHours = useCountTo(recoveredHours)
  const hoursText = `${num.format(shownHours)} ${shownHours === 1 ? 'hour' : 'hours'} a year`
  const finalHoursText = `${num.format(recoveredHours)} ${recoveredHours === 1 ? 'hour' : 'hours'} a year`

  // Screen readers hear one summary after the controls settle, rather than a
  // new figure for every step of a slider drag.
  const summary = `Potential annual value of recovered time ${gbp.format(recoveredValue)}. ${finalHoursText}.`
  const [announcement, setAnnouncement] = useState('')
  useEffect(() => {
    if (!tracked.current) return
    const t = setTimeout(() => setAnnouncement(summary), 700)
    return () => clearTimeout(t)
  }, [summary])

  return (
    <div className={`${toolkitSurfaceClass} p-6 text-ink`}>
      <h3 className="font-sans text-panel-title font-semibold text-ink">The cost of repetitive work</h3>

      <div role="group" aria-label="Your figures" className="mt-3 space-y-2">
        {controls.map((c) => (
          <Control key={c.key} control={c} value={inputs[c.key]} onChange={set(c.key)} />
        ))}
      </div>

      <div className="mt-4 border-t border-navy/10 pt-4">
        <p className="text-sm leading-snug text-secondary">Potential annual value of recovered time</p>
        <p data-testid="recovered-value" className="mt-1 text-figure font-semibold tabular-nums lg:text-[48px]">
          {gbp.format(shownValue)}
        </p>
        <p data-testid="recovered-hours" className="mt-[6px] text-sm font-medium tabular-nums">
          {hoursText}
        </p>
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </div>

      <p data-testid="assumption" className="mt-3 text-[0.8rem] font-medium leading-snug text-ink">
        Assuming a {inputs.reduction}% reduction over {WORKING_WEEKS} working weeks.
      </p>
      <p className="mt-1 text-xs leading-relaxed text-secondary">
        Illustrative estimate, not guaranteed cash savings. Implementation and ongoing software costs excluded.
      </p>

      {/* A native disclosure: keyboard operable, and its text is in the HTML. */}
      <details className="group mt-3 border-t border-navy/10">
        <summary
          // focus-visible: the ring is for keyboard use. The negative margin
          // gives it room around the label without moving the text.
          className="-mx-2 rounded-control px-2 flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden"
        >
          <span className="underline decoration-navy/40 decoration-2 underline-offset-4">Adjust assumptions</span>
          <ChevronDown aria-hidden="true" size={16} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>

        <fieldset className="pb-1">
          {/* The legend sets the spacing: padding on a fieldset sits below it. */}
          <legend className="pt-2 text-sm font-medium text-ink">Assumed reduction in manual work</legend>
          {/* Native radios, so arrow keys move between the options. */}
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-surface border border-navy/[0.15] bg-navy/[0.04] p-1">
            {REDUCTIONS.map((r) => (
              <label key={r} className="cursor-pointer">
                <input
                  type="radio"
                  name={radioName}
                  value={r}
                  checked={inputs.reduction === r}
                  onChange={() => set('reduction')(r)}
                  className="peer sr-only"
                />
                <span className="flex min-h-10 items-center justify-center rounded-control text-sm font-semibold tabular-nums text-ink peer-checked:bg-navy peer-checked:text-bone peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                  {r}%
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-secondary">
          <li>
            Hours recovered a year: weekly manual hours × {WORKING_WEEKS} working weeks × the assumed reduction.
          </li>
          <li>Value: hours recovered × average hourly employment cost.</li>
          <li>Hourly employment cost can include salary, employer contributions and relevant overheads.</li>
          <li>The reduction is an illustrative assumption, not a prediction or a figure from client results.</li>
          <li>Recovered employee time does not necessarily mean lower payroll spending.</li>
          <li>Implementation, software subscriptions and maintenance costs are excluded.</li>
          <li>Your figures stay in your browser.</li>
        </ul>
      </details>
    </div>
  )
}
