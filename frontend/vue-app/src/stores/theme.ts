import { defineStore } from 'pinia'
import { computed, onMounted, ref, watch } from 'vue'

type ThemeMode = 'light' | 'dark'

const THEME_KEY = 'hiphop-theme'

function applyTheme(mode: ThemeMode) {
  const html = document.documentElement
  if (mode === 'dark') {
    html.classList.add('dark')
    document.body.dataset.theme = 'dark'
  } else {
    html.classList.remove('dark')
    document.body.dataset.theme = 'light'
  }
}

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>('dark')

  const isDark = computed(() => mode.value === 'dark')

  function setMode(next: ThemeMode) {
    mode.value = next
  }

  function toggle() {
    setMode(isDark.value ? 'light' : 'dark')
  }

  onMounted(() => {
    const stored = (localStorage.getItem(THEME_KEY) as ThemeMode | null) ?? null
    if (stored === 'light' || stored === 'dark') {
      mode.value = stored
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      mode.value = prefersDark ? 'dark' : 'light'
    }
    applyTheme(mode.value)
  })

  watch(
    mode,
    value => {
      applyTheme(value)
      localStorage.setItem(THEME_KEY, value)
    },
    { immediate: false }
  )

  return {
    mode,
    isDark,
    setMode,
    toggle,
  }
})
