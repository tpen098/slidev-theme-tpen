<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  values: readonly (number | string)[]
  active?: readonly number[]
  start?: number
  variant?: 'compact' | 'sequence'
  negative?: boolean
  stop?: number
}>(), {
  active: () => [],
  start: 0,
  variant: 'compact',
  negative: false,
})
</script>

<template>
  <table class="data-strip" :data-variant="variant" :aria-label="label">
    <thead>
      <tr>
        <th class="data-strip-row-label" scope="col">Index</th>
        <th v-for="(_, index) in values" :key="index" scope="col">{{ start + index }}</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th class="data-strip-row-label" scope="row">{{ variant === 'sequence' ? 'Value' : label }}</th>
        <td
          v-for="(value, index) in values"
          :key="index"
          :class="{ 'data-strip-active': active.includes(start + index), 'data-strip-stop': stop === start + index }"
        >
          {{ value }}
          <span v-if="active.includes(start + index)" class="data-strip-marker">Selected</span>
          <span v-if="stop === start + index" class="data-strip-marker">Excluded stop index</span>
        </td>
      </tr>
      <tr v-if="negative" class="data-strip-negative">
        <th class="data-strip-row-label" scope="row">From end</th>
        <td v-for="(_, index) in values" :key="index">{{ index - values.length }}</td>
      </tr>
    </tbody>
  </table>
</template>
