<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { useLibraryStore } from '@/stores/library'
import { useThemeStore } from '@/stores/theme'

const libraryStore = useLibraryStore()
const themeStore = useThemeStore()

const search = ref(libraryStore.state.searchTerm)
const genre = ref(libraryStore.state.genreFilter)
const year = ref(libraryStore.state.yearFilter)
const sortKey = ref(libraryStore.state.sortKey)

let searchDebounce: ReturnType<typeof setTimeout> | null = null

watch(
  search,
  value => {
    if (searchDebounce) clearTimeout(searchDebounce)
    searchDebounce = setTimeout(() => {
      libraryStore.setSearchTerm(value)
    }, 200)
  }
)

watch(genre, value => {
  libraryStore.setGenreFilter(value)
})

watch(year, value => {
  libraryStore.setYearFilter(value)
})

watch(sortKey, value => {
  libraryStore.setSortKey(value)
})

const viewMode = computed(() => libraryStore.state.viewMode)
const isLight = computed(() => !themeStore.isDark)

function toggleView() {
  libraryStore.toggleViewMode()
}

const filterChips = [
  { key: 'all', label: 'All Eras' },
  { key: 'classic', label: 'Classic 90s' },
  { key: '2000', label: '2000s' },
  { key: 'modern', label: 'Modern' },
]

const genres = [
  { key: 'all', label: 'All Genres' },
  { key: 'Hip-Hop', label: 'Hip-Hop' },
  { key: 'Conscious Rap', label: 'Conscious Rap' },
  { key: 'Funk Rap', label: 'Funk Rap' },
]

const sortOptions = [
  { key: 'popular', label: 'Most Streamed' },
  { key: 'recent', label: 'Newest' },
  { key: 'alphabetical', label: 'A → Z' },
  { key: 'rhyme', label: 'Complex Rhyme' },
]
</script>

<template>
  <div class="glass-panel flex flex-col gap-4 rounded-3xl px-4 py-4 shadow-glow lg:flex-row lg:items-center lg:gap-6">
    <div
      class="flex flex-1 items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm lg:text-base"
      :class="isLight ? 'bg-white/80 text-slate-700' : ''"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.65 5.65a7.5 7.5 0 0 0 11 11Z" />
      </svg>
      <input
        v-model="search"
        type="search"
        class="w-full bg-transparent font-medium text-slate-100 placeholder:text-slate-400 focus:outline-none"
        :class="isLight ? 'text-slate-800 placeholder:text-slate-500' : ''"
        placeholder="Search tracks, artists, wordplay..."
      />
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <select
        v-model="genre"
        class="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/40"
        :class="isLight ? 'border-slate-200 bg-white/60 text-slate-800 hover:border-slate-400' : ''"
      >
        <option v-for="option in genres" :key="option.key" :value="option.key">{{ option.label }}</option>
      </select>

      <div class="flex items-center gap-2">
        <button
          v-for="chip in filterChips"
          :key="chip.key"
          class="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide transition"
          :class="[
            year === chip.key
              ? 'border-transparent bg-gradient-to-r from-primary/80 via-accent/60 to-secondary/80 text-white shadow-glow'
              : 'border-white/10 text-slate-200 hover:border-white/30 hover:text-white',
            isLight && year !== chip.key ? 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-800' : '',
          ]"
          @click="year = chip.key"
        >
          {{ chip.label }}
        </button>
      </div>

      <select
        v-model="sortKey"
        class="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/40"
        :class="isLight ? 'border-slate-200 bg-white/60 text-slate-800 hover:border-slate-400' : ''"
      >
        <option v-for="option in sortOptions" :key="option.key" :value="option.key">{{ option.label }}</option>
      </select>

      <button
        class="rounded-2xl border border-white/20 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
        :class="isLight ? 'border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900' : ''"
        @click="toggleView"
      >
        {{ viewMode === 'grid' ? 'List View' : 'Grid View' }}
      </button>
    </div>
  </div>
</template>
