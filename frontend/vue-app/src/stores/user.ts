import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Favorite, PlaybackHistoryItem, UserProfile } from '@/types/library'
import { tracks } from '@/data/mockLibrary'

interface UserState {
  profile: UserProfile | null
  favorites: Favorite[]
  history: PlaybackHistoryItem[]
  loading: boolean
}

const mockProfile: UserProfile = {
  id: 'user-1',
  username: 'versevisionary',
  avatarUrl: 'https://avatars.githubusercontent.com/u/5414233?v=4',
  role: 'curator',
  followers: 1820,
  following: 145,
  joinedAt: '2022-03-14T08:45:00Z',
}

const mockFavorites: Favorite[] = [
  { trackId: 'track-lose-yourself', addedAt: '2024-11-21T14:23:00Z' },
  { trackId: 'track-humble', addedAt: '2024-11-18T11:05:00Z' },
  { trackId: 'track-ny-state', addedAt: '2024-10-09T09:51:00Z' },
]

const mockHistory: PlaybackHistoryItem[] = [
  { trackId: 'track-humble', playedAt: '2024-11-23T19:42:00Z', duration: 174 },
  { trackId: 'track-lose-yourself', playedAt: '2024-11-23T19:30:00Z', duration: 320 },
  { trackId: 'track-alright', playedAt: '2024-11-22T08:17:00Z', duration: 207 },
  { trackId: 'track-king-kunta', playedAt: '2024-11-21T22:03:00Z', duration: 233 },
]

export const useUserStore = defineStore('user', () => {
  const state = ref<UserState>({
    profile: null,
    favorites: [],
    history: [],
    loading: false,
  })

  async function bootstrap() {
    if (state.value.profile) return
    state.value.loading = true

    try {
      await new Promise(resolve => setTimeout(resolve, 250))
      state.value.profile = mockProfile
      state.value.favorites = mockFavorites
      state.value.history = mockHistory
    } finally {
      state.value.loading = false
    }
  }

  function toggleFavorite(trackId: string) {
    const index = state.value.favorites.findIndex(item => item.trackId === trackId)
    if (index >= 0) {
      state.value.favorites.splice(index, 1)
    } else {
      state.value.favorites.push({ trackId, addedAt: new Date().toISOString() })
    }
  }

  const profile = computed(() => state.value.profile)

  const favoriteTracks = computed(() =>
    state.value.favorites
      .map(item => tracks.find(track => track.id === item.trackId))
      .filter(Boolean)
  )

  const listeningMinutesThisWeek = computed(() =>
    Math.round(state.value.history.reduce((sum, entry) => sum + entry.duration, 0) / 60)
  )

  return {
    state,
    profile,
    favoriteTracks,
    listeningMinutesThisWeek,
    bootstrap,
    toggleFavorite,
  }
})
