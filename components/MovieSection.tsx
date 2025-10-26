'use client'

import { Movie } from '@/types/movie'
import MovieCard from './MovieCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'

interface MovieSectionProps {
  title: string
  movies: Movie[]
  priority?: boolean
}

export default function MovieSection({ title, movies, priority = false }: MovieSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  if (!movies || movies.length === 0) return null

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white px-4">{title}</h2>
      
      <div className="relative group">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>
        
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>

        {/* Movie Grid */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 py-2"
        >
          {movies.map((movie, index) => (
            <div key={movie.id} className="flex-shrink-0 w-48">
              <MovieCard movie={movie} priority={priority && index < 6} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
