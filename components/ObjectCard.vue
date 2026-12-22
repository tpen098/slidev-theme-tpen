<script setup lang="ts">
import { ref, watch } from 'vue'

// One object: the name that points at it, its class, and the value of each attribute.
type Value = string | number | boolean | null
type Method = string | { name: string, extra?: boolean, label?: string }

const props = withDefaults(defineProps<{
  name?: string
  type: string
  fields: readonly { name: string, value: Value, private?: boolean, extra?: boolean }[]
  methods?: readonly Method[]
  active?: boolean
  hidden?: boolean
  compact?: boolean
  callable?: boolean
}>(), { methods: () => [] })

// With callable, each method is a button that asks the slide to run it.
const emit = defineEmits<{ call: [method: string] }>()
const method = (m: Method) => (typeof m === 'string' ? { name: m } : m)

const show = (v: Value) => (v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : String(v))

// Outline a value that just changed, so students know where to look.
const previous = ref(new Map<string, string>())
const changed = ref(new Set<string>())
watch(() => props.fields, (fields) => {
  const next = new Map<string, string>()
  const marks = new Set<string>()
  for (const f of fields) {
    next.set(f.name, show(f.value))
    if (previous.value.size && previous.value.get(f.name) !== show(f.value))
      marks.add(f.name)
  }
  previous.value = next
  changed.value = marks
}, { immediate: true, deep: true })
</script>

<template>
  <figure
    class="object-card" :data-active="active" :data-compact="compact"
    :style="{ visibility: hidden ? 'hidden' : undefined }"
    :aria-label="`${name ?? 'Object'} is a ${type}`"
  >
    <header class="object-card-header">
      <span v-if="name" class="object-card-name">{{ name }}</span>
      <span class="object-card-type">{{ type }}</span>
    </header>
    <dl class="object-card-fields">
      <div v-for="f in fields" :key="f.name" :data-private="f.private" :data-extra="f.extra">
        <dt>{{ f.name }}</dt>
        <dd :data-changed="changed.has(f.name)">{{ show(f.value) }}</dd>
      </div>
    </dl>
    <ul v-if="methods.length" class="object-card-methods" :data-callable="callable">
      <li v-for="m in methods.map(method)" :key="m.name" :data-extra="m.extra">
        <button v-if="callable" type="button" @click.stop="emit('call', m.name)">{{ m.label ?? `${m.name}()` }}</button>
        <template v-else>{{ m.label ?? `${m.name}()` }}</template>
      </li>
    </ul>
  </figure>
</template>
