// Illustrative estimate of the time spent on repetitive work. Pure functions so
// the calculator can be reused (and checked) independently of its interface.

export const WORKING_WEEKS = 48

export const FIELDS = {
  weeklyHours: { min: 0, max: 100, step: 1, initial: 15 },
  hourlyCost: { min: 10, max: 100, step: 5, initial: 25 },
} as const

export type FieldKey = keyof typeof FIELDS

/** Scenario assumptions, in per cent. Not figures from client results. */
export const REDUCTIONS = [25, 50, 75] as const
export type Reduction = (typeof REDUCTIONS)[number]

export type SavingsInputs = Record<FieldKey, number> & { reduction: Reduction }

export const DEFAULT_INPUTS: SavingsInputs = {
  weeklyHours: FIELDS.weeklyHours.initial,
  hourlyCost: FIELDS.hourlyCost.initial,
  reduction: 50,
}

/** Keeps a value inside the field's range and on one of its steps. */
export function normalise(key: FieldKey, value: number) {
  const { min, max, step, initial } = FIELDS[key]
  if (!Number.isFinite(value)) return initial
  const stepped = min + Math.round((value - min) / step) * step
  return Math.min(max, Math.max(min, stepped))
}

export function calculateSavings({ weeklyHours, hourlyCost, reduction }: SavingsInputs) {
  const annualHours = weeklyHours * WORKING_WEEKS
  // reduction is a whole percentage: multiply first to avoid float drift.
  const recoveredHours = (annualHours * reduction) / 100
  return { annualHours, recoveredHours, recoveredValue: recoveredHours * hourlyCost }
}
