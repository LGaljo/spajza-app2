<script setup lang="ts">
import { computed } from 'vue'
import { useItemsStore } from '~/stores/items.store'

const itemsStore = useItemsStore()

const filters = computed(() => itemsStore.filters)
const selected = computed(() => itemsStore.selected)
const showFilterClear = computed(
  () => selected.value?.category?.length || selected.value?.tags?.length || selected.value?.statuses?.length,
)

const emit = defineEmits<{
  (event: 'updateFilters', payload: { field: 'category' | 'tags' | 'statuses'; value: string[] }): void
  (event: 'resetFilters'): void
}>()

const toggleFilter = (key: 'category' | 'tags' | 'statuses') => {
  itemsStore.toggleFilter(key)
}
</script>

<template>
  <div class="space-y-2">
    <div v-for="(filter, key) in filters" :key="key">
      <button class="w-full flex items-center justify-between py-2 border-b" @click="toggleFilter(key)">
        <span>{{ filter.name }}</span>
        <span class="text-base-content/60">{{ filter.visible ? '−' : '+' }}</span>
      </button>
      <div v-if="filter.visible" class="pl-2 py-2 space-y-2">
        <label v-for="value in filter.values" :key="value[filter.valueKey]" class="flex items-center gap-2">
          <input
            v-if="filter.type === 'multiple'"
            type="checkbox"
            class="checkbox checkbox-sm"
            :value="value[filter.valueKey]"
            :checked="selected[key].includes(value[filter.valueKey])"
            @change="
              emit('updateFilters', {
                field: key,
                value: selected[key].includes(value[filter.valueKey])
                  ? selected[key].filter((entry) => entry !== value[filter.valueKey])
                  : [...selected[key], value[filter.valueKey]],
              })
            "
          />
          <span>{{ value[filter.nameKey] }}</span>
        </label>
      </div>
    </div>

    <button v-if="showFilterClear" class="btn btn-sm btn-outline w-full" @click="emit('resetFilters')">
      Počisti filtre
    </button>
  </div>
</template>
