import { defineShortcutsSetup } from '@slidev/types'

/**
 * Arrow keys move between whole slides; Space, period and comma play the
 * steps inside one. Slidev pauses shortcuts while a field has focus.
 */
export default defineShortcutsSetup((nav, base) => [
  ...base.map((shortcut) => {
    if (shortcut.name === 'next_right')
      return { ...shortcut, fn: nav.nextSlide }
    if (shortcut.name === 'prev_left')
      return { ...shortcut, fn: nav.prevSlide }
    return shortcut
  }),
  { name: 'next_step_period', key: 'period', fn: nav.next, autoRepeat: true },
  { name: 'prev_step_comma', key: 'comma', fn: nav.prev, autoRepeat: true },
])
