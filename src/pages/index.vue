<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from '#vue-router'
import { useItemsStore } from '~/stores/items.store'
import { useTagsStore } from '~/stores/tags.store'
import { useCategoriesStore } from '~/stores/categories.store'
import ItemCard from '~/components/ItemCard.vue'
import SidebarFilters from '~/components/SidebarFilters.vue'
import RentDialog from '~/components/modals/RentDialog.vue'
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/vue/24/solid'

definePageMeta({
  layout: 'default',
})

const route = useRoute()
const router = useRouter()
const itemsStore = useItemsStore()
const tagsStore = useTagsStore()
const categoriesStore = useCategoriesStore()

const { search, limit, loading: loadingRef, get: itemsRef, currentSort } = storeToRefs(itemsStore)


const searchValue = computed({
  get: () => search.value ?? '',
  set: (value) => itemsStore.setSearch(value),
})

const sort = computed(() => currentSort.value)
const items = computed(() => itemsRef.value)
const loading = computed(() => loadingRef.value)

const hasMore = ref(true)
const rentDialogRef = ref<InstanceType<typeof RentDialog> | null>(null)

const statuses = [
  { text: 'Novo', value: 'NEW' },
  { text: 'Izposojeno', value: 'BORROWED' },
  { text: 'Na voljo', value: 'STORED' },
  { text: 'Odpisano', value: 'WRITTEN_OFF' },
]

const applyFetchResult = (res: any[]) => {
  hasMore.value = !(!res?.length || res.length < limit.value)
}

const loadInitial = async () => {
  try {
    const tagsRes = await tagsStore.fetch(null)
    itemsStore.setFilterValues({ key: 'tags', values: tagsRes })
  } catch (err) {
    console.error(err)
  }

  try {
    const categoriesRes = await categoriesStore.fetch(null)
    itemsStore.setFilterValues({ key: 'category', values: categoriesRes })
  } catch (err) {
    console.error(err)
  }

  itemsStore.setFilterValues({ key: 'statuses', values: statuses })
  itemsStore.setFilters(route.query)
  itemsStore.reset()
  hasMore.value = true
  await loadMore()
}

const loadMore = async () => {
  if (!hasMore.value) return
  const res: any[] = await itemsStore.fetch()
  applyFetchResult(res)
}

const onSearch = async () => {
  const res: any[] = await itemsStore.updateFilters({ field: 'search', value: searchValue.value })
  applyFetchResult(res)
}

const clearSearch = async () => {
  if (!searchValue.value) return
  searchValue.value = ''
  const res: any[] = await itemsStore.updateFilters({ field: 'search', value: '' })
  applyFetchResult(res)
}

const onSortField = async (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  const res: any[] = await itemsStore.onSortUpdate({ field: value })
  applyFetchResult(res)
}

const onSortDir = async () => {
  const res: any[] = await itemsStore.onSortUpdate({ dir: sort.value.dir === 'asc' ? 'desc' : 'asc' })
  applyFetchResult(res)
}

const onRentItem = (item: any) => {
  rentDialogRef.value?.open(item)
}

const openItem = (itemId: string) => {
  router.push(`/item/${itemId}`)
}

const onFilterUpdate = async (payload: { field: 'category' | 'tags' | 'statuses'; value: string[] }) => {
  const res: any[] = await itemsStore.updateFilters(payload)
  applyFetchResult(res)
}

const onResetFilters = async () => {
  itemsStore.resetFilters()
  itemsStore.reset()
  const res: any[] = await itemsStore.fetch()
  applyFetchResult(res)
}

onMounted(loadInitial)
</script>

<template>
  <section class="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <div class="flex flex-col items-center gap-3">
      <div class="join w-full max-w-xl">
        <input
          v-model="searchValue"
          type="text"
          class="input input-bordered join-item w-full"
          placeholder="Išči"
          @keydown.enter.prevent="onSearch"
        />
        <button v-if="searchValue" class="btn join-item" @click="clearSearch">Počisti</button>
        <button class="btn btn-primary join-item" @click="onSearch">Išči</button>
      </div>
      <div class="flex items-center gap-2">
        <select class="select select-bordered select-sm" :value="sort.field" @change="onSortField">
          <option v-for="option in sort.options" :key="option.value" :value="option.value">
            {{ option.text }}
          </option>
        </select>
        <button
          class="btn btn-sm btn-outline w-12 min-w-12 text-base-content px-1"
          type="button"
          @click="onSortDir"
          aria-label="Preklopi smer sortiranja"
        >
          <ChevronUpIcon v-if="sort.dir === 'asc'" class="w-4 max-w-4 text-base-content" />
          <ChevronDownIcon v-else class="w-4 max-w-4 text-base-content" />
        </button>
      </div>
    </div>

    <div class="grid gap-6 md:grid-cols-[240px_1fr]">
      <aside class="order-1 md:order-1">
        <SidebarFilters @updateFilters="onFilterUpdate" @resetFilters="onResetFilters" />
      </aside>

      <div class="space-y-4 order-2 md:order-2">
        <div v-if="items?.length">
          <div class="space-y-4">
            <div v-for="item in items" :key="item._id" class="cursor-pointer" @click="openItem(item._id)">
              <ItemCard :item="item" @rent="onRentItem(item)" />
            </div>
          </div>
        </div>
        <div v-else class="text-center text-base-content/70">Ni rezultatov iskanja</div>

        <div class="flex justify-center">
          <button v-if="hasMore" class="btn btn-outline" :disabled="loading" @click="loadMore">
            <span v-if="loading" class="loading loading-spinner loading-sm"></span>
            Naloži več
          </button>
          <div v-else class="text-sm text-base-content/60">Konec seznama</div>
        </div>
      </div>
    </div>

    <RentDialog ref="rentDialogRef" />
  </section>
</template>
