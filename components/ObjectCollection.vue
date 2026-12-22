<script setup lang="ts">
// A manager object and the objects it keeps in self.items, one row per object, keyed by a stable ID.
defineProps<{
  name?: string
  type: string
  idLabel?: string
  showType?: boolean
  rows: readonly { id: string, label: string, type?: string, detail?: string | number }[]
  detailLabel?: string
  active?: string
  added?: string
  removed?: string
  missing?: string
}>()
</script>

<template>
  <figure class="object-collection" :aria-label="`${name ?? type} holds ${rows.length} objects`">
    <header class="object-card-header">
      <span v-if="name" class="object-card-name">{{ name }}</span>
      <span class="object-card-type">{{ type }}</span>
    </header>
    <div class="object-collection-attr">items</div>
    <table>
      <thead>
        <tr>
          <th scope="col">{{ idLabel ?? 'ID' }}</th>
          <th scope="col">Name</th>
          <th v-if="showType" scope="col">Class</th>
          <th v-if="detailLabel" scope="col">{{ detailLabel }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in rows" :key="row.id"
          :data-active="active === row.id" :data-added="added === row.id" :data-removed="removed === row.id"
        >
          <td class="object-collection-id">{{ row.id }}</td>
          <td>{{ row.label }}</td>
          <td v-if="showType" class="object-collection-type">{{ row.type }}</td>
          <td v-if="detailLabel" class="object-collection-detail">{{ row.detail }}</td>
        </tr>
        <tr v-if="!rows.length"><td :colspan="2 + (detailLabel ? 1 : 0) + (showType ? 1 : 0)" class="object-collection-empty">empty list []</td></tr>
      </tbody>
    </table>
    <p v-if="missing" class="object-collection-missing">find("{{ missing }}") → None</p>
  </figure>
</template>
