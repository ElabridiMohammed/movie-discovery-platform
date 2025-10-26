import axios from 'axios'
import { Movie, MovieDetails, Cast, Video, Review, Genre } from '@/types/movie'

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || 'demo_key'
const API_URL = process.env.NEXT_PUBLIC_TMDB_API_URL || 'https://api.themoviedb.org/3'

const tmdbClient = axios.create({
  baseURL: API_URL,
  params: {
    api_key: API_KEY,
  },
})

export async function fetchTrendingMovies(timeWindow: 'day' | 'week' = 'week'): Promise<Movie[]> {
  const response = await tmdbClient.get(`/trending/movie/${timeWindow}`)
  return response.data.results
}

export async function fetchPopularMovies(page: number = 1): Promise<Movie[]> {
  const response = await tmdbClient.get('/movie/popular', {
    params: { page },
  })
  return response.data.results
}

export async function fetchTopRatedMovies(page: number = 1): Promise<Movie[]> {
  const response = await tmdbClient.get('/movie/top_rated', {
    params: { page },
  })
  return response.data.results
}

export async function fetchUpcomingMovies(page: number = 1): Promise<Movie[]> {
  const response = await tmdbClient.get('/movie/upcoming', {
    params: { page },
  })
  return response.data.results
}

export async function fetchMovieDetails(id: number): Promise<MovieDetails> {
  const response = await tmdbClient.get(`/movie/${id}`)
  return response.data
}

export async function fetchMovieCredits(id: number): Promise<Cast[]> {
  const response = await tmdbClient.get(`/movie/${id}/credits`)
  return response.data.cast.slice(0, 15)
}

export async function fetchMovieVideos(id: number): Promise<Video[]> {
  const response = await tmdbClient.get(`/movie/${id}/videos`)
  return response.data.results.filter((video: Video) => video.site === 'YouTube')
}

export async function fetchMovieReviews(id: number): Promise<Review[]> {
  const response = await tmdbClient.get(`/movie/${id}/reviews`)
  return response.data.results.slice(0, 5)
}

export async function fetchSimilarMovies(id: number): Promise<Movie[]> {
  const response = await tmdbClient.get(`/movie/${id}/similar`)
  return response.data.results.slice(0, 10)
}

export async function fetchRecommendedMovies(id: number): Promise<Movie[]> {
  const response = await tmdbClient.get(`/movie/${id}/recommendations`)
  return response.data.results.slice(0, 10)
}

export async function searchMovies(query: string, page: number = 1): Promise<Movie[]> {
  if (!query) return []
  const response = await tmdbClient.get('/search/movie', {
    params: { query, page },
  })
  return response.data.results
}

export async function discoverMovies(params: {
  genre?: string
  year?: string
  sortBy?: string
  minRating?: number
  page?: number
}): Promise<Movie[]> {
  const response = await tmdbClient.get('/discover/movie', {
    params: {
      with_genres: params.genre,
      primary_release_year: params.year,
      sort_by: params.sortBy || 'popularity.desc',
      'vote_average.gte': params.minRating,
      page: params.page || 1,
    },
  })
  return response.data.results
}

export async function fetchGenres(): Promise<Genre[]> {
  const response = await tmdbClient.get('/genre/movie/list')
  return response.data.genres
}

export function getImageUrl(path: string | null, size: 'w200' | 'w500' | 'original' = 'w500'): string {
  if (!path) return '/placeholder-movie.jpg'
  return `https://image.tmdb.org/t/p/${size}${path}`
}

export function getYoutubeUrl(key: string): string {
  return `https://www.youtube.com/watch?v=${key}`
}
