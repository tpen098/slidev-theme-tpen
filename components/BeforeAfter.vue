<script setup lang="ts">
import { computed } from 'vue'

/**
 * Two listings that differ in one idea. `refactor` labels them Before and
 * After; `mistake` labels them Mistake and Fix and colours each side. Put
 * the one-line reason in the `why` slot. Mark changed lines with
 * `# [!code ++]` and `# [!code --]`.
 */
const props = withDefaults(defineProps<{
  variant?: 'refactor' | 'mistake' | 'compare'
  left?: string
  right?: string
  direction?: 'row' | 'stack'
}>(), { variant: 'refactor', direction: 'row' })

const labels = computed(() => {
  if (props.variant === 'mistake')
    return ['Mistake', 'Fix']
  if (props.variant === 'compare')
    return ['', '']
  return ['Before', 'After']
})
</script>

<template>
  <div class="tp-before-after" :data-variant="variant" :data-direction="direction">
    <section data-side="before">
      <div v-if="left ?? labels[0]" class="tp-before-after-label">{{ left ?? labels[0] }}</div>
      <slot name="before" />
    </section>
    <section data-side="after">
      <div v-if="right ?? labels[1]" class="tp-before-after-label">{{ right ?? labels[1] }}</div>
      <slot name="after" />
    </section>
    <p v-if="$slots.why" class="tp-before-after-why"><slot name="why" /></p>
  </div>
</template>
