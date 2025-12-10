<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import PrimaryNav from './PrimaryNav.vue'
import ThemeToggle from './ThemeToggle.vue'
import UserMenu from './UserMenu.vue'
import HeaderSearch from './HeaderSearch.vue'

import { useThemeStore } from '@/stores/theme'
import { useLibraryStore } from '@/stores/library'
import { useUserStore } from '@/stores/user'

const sidebarOpen = ref(false)

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()
const libraryStore = useLibraryStore()
const userStore = useUserStore()

const isDark = computed(() => themeStore.mode === 'dark')
const user = computed(() => userStore.profile)

function handleGlobalSearch(term: string) {
  libraryStore.setSearchTerm(term)
  if (route.name !== 'library') {
    router.push({ name: 'library', query: term ? { q: term } : undefined })
  }
}

function closeSidebar() {
  sidebarOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    closeSidebar()
  }
)

onMounted(() => {
  libraryStore.load()
  userStore.bootstrap()
  if (!themeStore.mode) {
    themeStore.setMode('dark')
  }
})
</script>

<template>
  <div
    class="flex min-h-screen bg-carbon text-slate-100 transition-colors duration-300"
    :class="isDark ? '' : 'text-slate-900 bg-slate-50'
      + ' [&_.glass-panel]:bg-white/70 [&_.glass-panel]:border-white/40 [&_.glass-panel]:shadow-lg'
    "
  >
    <div v-if="sidebarOpen" class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" @click="closeSidebar" />

    <aside
      class="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-carbon-alt/95 px-6 py-8 shadow-2xl shadow-black/40 transition-transform duration-300 lg:static lg:translate-x-0"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-accent to-secondary text-lg font-semibold text-white shadow-glow">HD</span>
          <div>
            <p class="text-sm font-medium uppercase tracking-[0.4em] text-slate-400">Hip-Hop</p>
            <p class="text-lg font-semibold text-white">Deconstructor</p>
          </div>
        </div>
        <button class="lg:hidden text-slate-400 hover:text-white" @click="closeSidebar" aria-label="Close navigation">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="mt-10 flex-1 overflow-y-auto">
        <PrimaryNav @navigate="closeSidebar" />
      </div>

      <div class="mt-8 space-y-4">
        <ThemeToggle />
        <UserMenu v-if="user" :user="user!" />
      </div>
    </aside>

    <div class="flex flex-1 flex-col lg:ml-0">
      <header class="sticky top-0 z-30 flex items-center gap-4 border-b border-white/10 bg-carbon-alt/80 px-4 py-4 backdrop-blur-xl lg:px-8" :class="isDark ? '' : 'border-slate-200 bg-white/90'">
        <button
          class="rounded-lg border border-white/10 p-2 text-slate-200 transition hover:border-white hover:text-white lg:hidden"
          :class="isDark ? '' : 'border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900'"
          @click="sidebarOpen = true"
          aria-label="Open navigation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>

        <HeaderSearch class="flex-1" @search="handleGlobalSearch" />
      </header>

      <main class="flex-1 overflow-y-auto px-4 py-8 lg:px-10">
        <slot />
      </main>
    </div>
  </div>
</template>
