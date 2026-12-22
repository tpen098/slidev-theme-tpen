/**
 * Tones name a meaning, not a colour. Each tone reads two CSS variables,
 * an ink (text, lines) and a wash (fills), so a colour scheme can change
 * every tone without touching a component.
 */
export const tones = [
  'concept',
  'exercise',
  'challenge',
  'hands-on',
  'quiz',
  'refactor',
  'output',
  'good',
  'wait',
  'bad',
  'neutral',
] as const

export type Tone = typeof tones[number]

/** Older names that still resolve, so decks written for the bootcamp keep working. */
const aliases: Record<string, Tone> = {
  practice: 'exercise',
  state: 'concept',
  result: 'output',
  warning: 'bad',
  info: 'concept',
}

/** The five activity types. Each has a fixed tone and a default label. */
export const activities = {
  'exercise': 'Exercise',
  'challenge': 'Challenge',
  'hands-on': 'Hands-on',
  'quiz': 'Quiz',
  'refactor': 'Refactor',
} as const

export type Activity = keyof typeof activities

export function toTone(value?: string, fallback: Tone = 'concept'): Tone {
  if (!value)
    return fallback
  if ((tones as readonly string[]).includes(value))
    return value as Tone
  return aliases[value] ?? fallback
}

export function isActivity(value?: string): value is Activity {
  return !!value && value in activities
}

/** CSS variables for one tone, ready to bind to a style attribute. */
export function toneVars(tone: Tone, prefix = 'tone') {
  return {
    [`--${prefix}-ink`]: `var(--tp-${tone}-ink)`,
    [`--${prefix}-wash`]: `var(--tp-${tone}-wash)`,
  }
}

/** The three code sizes. Set one per slide with `codeSize`. */
export const codeSizes = ['regular', 'dense', 'tight'] as const
export type CodeSize = typeof codeSizes[number]

export function toCodeSize(value?: string): CodeSize {
  if (value === 'compact')
    return 'dense'
  return (codeSizes as readonly string[]).includes(value ?? '') ? value as CodeSize : 'regular'
}
