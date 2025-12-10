<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  Compass,
  LibraryBig,
  LineChart,
  Settings2,
  UserRound,
} from 'lucide-vue-next'

const emit = defineEmits<{
  navigate: []
}>()

const route = useRoute()

interface NavItem {
  name: string
  label: string
  description: string
  icon: any
}

const navItems = computed<NavItem[]>(() => [
  { name: 'dashboard', label: 'Overview', description: 'Activity snapshots & featured drops', icon: Compass },
  { name: 'library', label: 'Library', description: 'Browse tracks, albums & breakdowns', icon: LibraryBig },
  { name: 'analytics', label: 'Analytics', description: 'Rhyme density & cadence insights', icon: LineChart },
  { name: 'admin', label: 'Admin Hub', description: 'Review submissions & manage catalog', icon: Settings2 },
  { name: 'profile', label: 'Profile', description: 'Favorites, history & collaborators', icon: UserRound },
])

function isActive(name: string) {
  return route.name === name || route.matched.some(record => record.name === name)
}
</script>

<template>
  <nav class="space-y-2">
    <RouterLink
      v-for="item in navItems"
      :key="item.name"
      :to="{ name: item.name }"
      class="group flex items-center gap-4 rounded-2xl px-4 py-4 transition"
      :class="[
        isActive(item.name)
          ? 'bg-gradient-to-r from-primary/50 via-accent/30 to-secondary/40 text-white shadow-glow'
          : 'text-slate-300 hover:bg-white/10 hover:text-white',
      ]"
      @click="emit('navigate')"
    >
      <span class="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-white/10 text-2xl group-hover:bg-white/20">
        <component :is="item.icon" class="h-6 w-6" />
      </span>
      <div class="flex flex-col">
        <span class="font-semibold tracking-wide">{{ item.label }}</span>
        <span class="text-xs text-slate-400 group-hover:text-slate-200">{{ item.description }}</span>
      </div>
    </RouterLink>
  </nav>
</template>
