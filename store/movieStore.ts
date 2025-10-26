import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Movie, MovieDetails, SearchFilters, WatchlistItem } from '@/types/movie'
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchTopRatedMovies,
  searchMovies,
  discoverMovies,
} from '@/lib/tmdb'

interface MovieStore {
  trendingMovies: Movie[]
  popularMovies: Movie[]
  topRatedMovies: Movie[]
  searchResults: Movie[]
  selectedMovie: MovieDetails | null
  watchlist: WatchlistItem[]
  searchFilters: SearchFilters
  isLoading: boolean
  error: string | null
  currentPage: number
  hasMore: boolean

  // Actions
  fetchInitialData: () => Promise<void>
  loadMoreMovies: () => Promise<void>
  setSelectedMovie: (movie: MovieDetails | null) => void
  addToWatchlist: (movieId: number) => void
  removeFromWatchlist: (movieId: number) => void
  isInWatchlist: (movieId: number) => boolean
  setSearchFilters: (filters: Partial<SearchFilters>) => void
  performSearch: () => Promise<void>
  getRecommendations: () => Movie[]
}

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      trendingMovies: [],
      popularMovies: [],
      topRatedMovies: [],
      searchResults: [],
      selectedMovie: null,
      watchlist: [],
      searchFilters: {
        query: '',
        genre: '',
        year: '',
        sortBy: 'popularity.desc',
        minRating: 0,
      },
      isLoading: false,
      error: null,
      currentPage: 1,
      hasMore: true,

      fetchInitialData: async () => {
        set({ isLoading: true, error: null })
        try {
          const [trending, popular, topRated] = await Promise.all([
            fetchTrendingMovies(),
            fetchPopularMovies(),
            fetchTopRatedMovies(),
          ])

          set({
            trendingMovies: trending,
            popularMovies: popular,
            topRatedMovies: topRated,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: 'Failed to fetch movies',
            isLoading: false,
          })
        }
      },

      loadMoreMovies: async () => {
        const { currentPage, searchFilters, popularMovies } = get()
        const nextPage = currentPage + 1

        try {
          let newMovies: Movie[]

          if (searchFilters.query) {
            newMovies = await searchMovies(searchFilters.query, nextPage)
          } else if (
            searchFilters.genre ||
            searchFilters.year ||
            searchFilters.minRating > 0
          ) {
            newMovies = await discoverMovies({ ...searchFilters, page: nextPage })
          } else {
            newMovies = await fetchPopularMovies(nextPage)
          }

          if (newMovies.length === 0) {
            set({ hasMore: false })
          } else {
            set({
              popularMovies: [...popularMovies, ...newMovies],
              currentPage: nextPage,
            })
          }
        } catch (error) {
          console.error('Failed to load more movies:', error)
        }
      },

      setSelectedMovie: (movie) => set({ selectedMovie: movie }),

      addToWatchlist: (movieId) => {
        const item: WatchlistItem = {
          movieId,
          addedAt: new Date().toISOString(),
        }
        set((state) => ({
          watchlist: [...state.watchlist, item],
        }))
      },

      removeFromWatchlist: (movieId) => {
        set((state) => ({
          watchlist: state.watchlist.filter((item) => item.movieId !== movieId),
        }))
      },

      isInWatchlist: (movieId) => {
        return get().watchlist.some((item) => item.movieId === movieId)
      },

      setSearchFilters: (filters) => {
        set((state) => ({
          searchFilters: { ...state.searchFilters, ...filters },
          currentPage: 1,
          hasMore: true,
        }))
      },

      performSearch: async () => {
        const { searchFilters } = get()
        set({ isLoading: true, error: null, currentPage: 1 })

        try {
          let results: Movie[]

          if (searchFilters.query) {
            results = await searchMovies(searchFilters.query)
          } else if (
            searchFilters.genre ||
            searchFilters.year ||
            searchFilters.minRating > 0
          ) {
            results = await discoverMovies(searchFilters)
          } else {
            results = await fetchPopularMovies()
          }

          set({
            searchResults: results,
            popularMovies: results,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: 'Failed to search movies',
            isLoading: false,
          })
        }
      },

      getRecommendations: () => {
        const { watchlist, popularMovies, topRatedMovies } = get()
        
        // Simple recommendation algorithm based on watchlist
        if (watchlist.length === 0) {
          return topRatedMovies.slice(0, 10)
        }

        // Return popular movies not in watchlist
        return popularMovies
          .filter((movie) => !watchlist.some((item) => item.movieId === movie.id))
          .slice(0, 10)
      },
    }),
    {
      name: 'movie-storage',
      partialize: (state) => ({
        watchlist: state.watchlist,
      }),
    }
  )
)
