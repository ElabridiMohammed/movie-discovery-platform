'use client'

import { useEffect } from 'react'
import { useMovieStore } from '@/store/movieStore'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import MovieSection from '@/components/MovieSection'
import SearchBar from '@/components/SearchBar'

export default function Home() {
  const {
    trendingMovies,
    popularMovies,
    topRatedMovies,
    fetchInitialData,
    isLoading,
  } = useMovieStore()

  useEffect(() => {
    fetchInitialData()
  }, [fetchInitialData])

  if (isLoading && trendingMovies.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-netflix-red mx-auto mb-4"></div>
          <p className="text-gray-400">Loading amazing movies...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero movie={trendingMovies[0]} />
      
      <div className="relative z-10 -mt-32">
        <div className="container mx-auto px-4 space-y-12 pb-12">
          <SearchBar />
          
          <MovieSection
            title="Trending Now"
            movies={trendingMovies}
            priority
          />
          
          <MovieSection
            title="Popular Movies"
            movies={popularMovies}
          />
          
          <MovieSection
            title="Top Rated"
            movies={topRatedMovies}
          />
        </div>
      </div>
    </main>
  )
}
