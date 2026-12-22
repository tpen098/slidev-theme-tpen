<script setup lang="ts">
// A list of records drawn as rows. Row indices sit on the left, item indices on top.
withDefaults(defineProps<{
  label: string
  rows: readonly (readonly (string | number)[])[]
  activeRow?: number
  activeCell?: readonly [number, number]
  hideIndices?: boolean
}>(), { hideIndices: false })
</script>

<template>
  <table class="record-table" :aria-label="label" :data-hide-indices="hideIndices">
    <thead>
      <tr>
        <th scope="col"><span class="sr-only">Record index</span></th>
        <th v-for="(_, column) in rows[0]" :key="column" scope="col">{{ column }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in rows" :key="rowIndex" :data-active="activeRow === rowIndex">
        <th scope="row">{{ rowIndex }}</th>
        <td
          v-for="(value, column) in row" :key="column"
          :data-active="activeRow === rowIndex || (activeCell?.[0] === rowIndex && activeCell?.[1] === column)"
        >
          {{ value }}
        </td>
      </tr>
    </tbody>
  </table>
</template>
