<script setup lang="ts">
// A class drawn as a blueprint: its name, then the names of its attributes and methods. No values.
type Member = string | { name: string, tag?: string, state?: 'inherited' | 'new' | 'override' | 'hidden' }

withDefaults(defineProps<{
  name: string
  parent?: string
  attributes?: readonly Member[]
  methods?: readonly Member[]
  abstract?: boolean
  active?: readonly string[]
  compact?: boolean
  wide?: boolean
}>(), {
  attributes: () => [],
  methods: () => [],
  active: () => [],
})

const member = (m: Member) => (typeof m === 'string' ? { name: m } : m)
</script>

<template>
  <figure class="class-card" :data-abstract="abstract" :data-compact="compact" :data-wide="wide" :aria-label="`Class ${name}`">
    <header class="class-card-header">
      <span class="class-card-name">{{ name }}<span v-if="parent" class="class-card-parent">({{ parent }})</span></span>
      <span class="class-card-kind">{{ abstract ? 'abstract' : 'class' }}</span>
    </header>
    <ul v-if="attributes.length" class="class-card-members" data-kind="attributes">
      <li
        v-for="m in attributes.map(member)" :key="m.name"
        :data-state="m.state" :data-active="active.includes(m.name)"
      >
        <span>{{ m.name }}</span><span v-if="m.tag" class="class-card-tag">{{ m.tag }}</span>
      </li>
    </ul>
    <ul v-if="methods.length" class="class-card-members" data-kind="methods">
      <li
        v-for="m in methods.map(member)" :key="m.name"
        :data-state="m.state" :data-active="active.includes(m.name)"
      >
        <span>{{ m.name }}<span class="class-card-parens">()</span></span><span v-if="m.tag" class="class-card-tag">{{ m.tag }}</span>
      </li>
    </ul>
  </figure>
</template>
