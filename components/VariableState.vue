<script setup lang="ts">
import { ref, watch } from 'vue'

type Value = string | number

const props = defineProps<{
  label: string
  groups: readonly {
    label: string
    variables: readonly { name: string, value: Value }[]
  }[]
}>()

/** The role decides the color: names at the top level, names inside a call, temporary values and returns. */
function role(label: string) {
  if (label.startsWith('Inside '))
    return 'local'
  if (label === 'Expression' || label === 'Input')
    return 'temporary'
  if (label === 'Return value')
    return 'return'
  return 'variables'
}

const key = (group: string, name: string) => `${group}\u0000${name}`

// Outline the value that just changed, so students know where to look.
const previous = ref(new Map<string, Value>())
const changed = ref(new Set<string>())

watch(() => props.groups, (groups) => {
  const next = new Map<string, Value>()
  const marks = new Set<string>()
  for (const group of groups) {
    for (const variable of group.variables) {
      const id = key(group.label, variable.name)
      next.set(id, variable.value)
      if (variable.value !== '' && previous.value.has(id) && previous.value.get(id) !== variable.value)
        marks.add(id)
    }
  }
  previous.value = next
  changed.value = marks
}, { immediate: true, deep: true })
</script>

<template>
  <section class="variable-state" :aria-label="label">
    <div v-for="(group, i) in groups" :key="`${group.label}-${i}`" class="variable-state-group" :data-role="role(group.label)">
      <h3>{{ group.label }}</h3>
      <dl>
        <div v-for="variable in group.variables" :key="variable.name" class="variable-state-binding">
          <dt>{{ variable.name }}</dt>
          <dd aria-live="polite" :data-changed="changed.has(key(group.label, variable.name))">
            <Transition name="variable-value">
              <span :key="variable.value">{{ variable.value }}</span>
            </Transition>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
