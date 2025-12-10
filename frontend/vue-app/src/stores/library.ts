import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

import type { Album, Track } from '@/types/library'
import { albums as mockAlbums, tracks as mockTracks, featuredTrackIds } from '@/data/mockLibrary'

interface LibraryState {
  tracks: Track[]
  albums: Album[]
  featuredIds: string[]
  loading: boolean
  error: string | null
  searchTerm: string
  genreFilter: string
  yearFilter: string
  sortKey: 'popular' | 'recent' | 'alphabetical' | 'rhyme'
  viewMode: 'grid' | 'list'
  page: number
  pageSize: number
}

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export const useLibraryStore = defineStore('library', () => {
  const state = ref<LibraryState>({
    tracks: [],
    albums: [],
    featuredIds: featuredTrackIds,
    loading: false,
    error: null,
    searchTerm: '',
    genreFilter: 'all',
    yearFilter: 'all',
    sortKey: 'popular',
    viewMode: 'grid',
    page: 1,
    pageSize: 12,
  })

  async function load(force = false) {
    if (state.value.tracks.length && !force) return

    state.value.loading = true
    state.value.error = null

    try {
      const [{ data: trackPayload }, { data: albumPayload }] = await Promise.all([
        axios
          .get<{ data: Track[] }>(`${API_BASE_URL}/api/tracks`)
          .catch(() => ({ data: { data: mockTracks } } as { data: { data: Track[] } })),
        axios
          .get<{ data: Album[] }>(`${API_BASE_URL}/api/albums`)
          .catch(() => ({ data: { data: mockAlbums } } as { data: { data: Album[] } })),
      ])

      state.value.tracks = trackPayload?.data ?? mockTracks
      state.value.albums = albumPayload?.data ?? mockAlbums
    } catch (error) {
      console.error('Failed to load library content', error)
      state.value.tracks = mockTracks
      state.value.albums = mockAlbums
      state.value.error = 'Using offline mode. Live catalog unavailable.'
    } finally {
      state.value.loading = false
    }
  }

  function setSearchTerm(term: string) {
    state.value.searchTerm = term
    state.value.page = 1
  }

  function setGenreFilter(genre: string) {
    state.value.genreFilter = genre
    state.value.page = 1
  }

  function setYearFilter(year: string) {
    state.value.yearFilter = year
    state.value.page = 1
  }

  function setSortKey(key: LibraryState['sortKey']) {
    state.value.sortKey = key
  }

  function toggleViewMode() {
    state.value.viewMode = state.value.viewMode === 'grid' ? 'list' : 'grid'
  }

  function nextPage() {
    if (displayedCount.value < filteredTracks.value.length) {
      state.value.page += 1
    }
  }

  function resetPagination() {
    state.value.page = 1
  }

  const allTracks = computed(() => state.value.tracks)
  const allAlbums = computed(() => state.value.albums)

  const featuredTracks = computed(() =>
    state.value.featuredIds
      .map(id => state.value.tracks.find(track => track.id === id))
      .filter(Boolean) as Track[]
  )

  const filtersActive = computed(() => state.value.genreFilter !== 'all' || state.value.yearFilter !== 'all' || !!state.value.searchTerm)

  const filteredTracks = computed(() => {
    let list = [...state.value.tracks]

    if (state.value.searchTerm) {
      const term = state.value.searchTerm.toLowerCase()
      list = list.filter(track => track.title.toLowerCase().includes(term) || track.artist.toLowerCase().includes(term))
    }

    if (state.value.genreFilter !== 'all') {
      list = list.filter(track => track.genre === state.value.genreFilter)
    }

    if (state.value.yearFilter !== 'all') {
      if (state.value.yearFilter === 'classic') {
        list = list.filter(track => track.year < 2000)
      } else if (state.value.yearFilter === 'modern') {
        list = list.filter(track => track.year >= 2010)
      } else {
        const yearNumber = Number.parseInt(state.value.yearFilter, 10)
        if (!Number.isNaN(yearNumber)) {
          list = list.filter(track => track.year >= yearNumber && track.year < yearNumber + 10)
        }
      }
    }

    switch (state.value.sortKey) {
      case 'recent':
        list.sort((a, b) => b.year - a.year)
        break
      case 'alphabetical':
        list.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'rhyme':
        list.sort((a, b) => b.stats.rhymeComplexity - a.stats.rhymeComplexity)
        break
      default:
        list.sort((a, b) => b.stats.playCount - a.stats.playCount)
    }

    return list
  })

  const displayedCount = computed(() => state.value.page * state.value.pageSize)

  const displayTracks = computed(() => filteredTracks.value.slice(0, displayedCount.value))

  function findTrackById(id: string) {
    return state.value.tracks.find(track => track.id === id) ?? null
  }

  function findAlbumById(id: string) {
    return state.value.albums.find(album => album.id === id) ?? null
  }

  const heroMetrics = computed(() => {
    const totalStreams = state.value.tracks.reduce((sum, track) => sum + track.stats.playCount, 0)
    const totalFavorites = state.value.tracks.reduce((sum, track) => sum + track.stats.favorites, 0)
    const averageRhyme = state.value.tracks.reduce((sum, track) => sum + track.stats.rhymeComplexity, 0) / Math.max(state.value.tracks.length, 1)

    return {
      totalStreams,
      totalFavorites,
      averageRhyme: Number.parseFloat(averageRhyme.toFixed(2)),
    }
  })

  return {
    state,
    load,
    setSearchTerm,
    setGenreFilter,
    setYearFilter,
    setSortKey,
    toggleViewMode,
    nextPage,
    resetPagination,
    allTracks,
    allAlbums,
    featuredTracks,
    filtersActive,
    filteredTracks,
    displayTracks,
    displayedCount,
    findTrackById,
    findAlbumById,
    heroMetrics,
  }
})
