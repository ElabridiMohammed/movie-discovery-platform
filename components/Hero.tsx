'use client'

import { Movie } from '@/types/movie'
import { getImageUrl } from '@/lib/tmdb'
import { Play, Info } from 'lucide-react'
import { motion } from 'framer-motion'

interface HeroProps {
  movie?: Movie
}

export default function Hero({ movie }: HeroProps) {
  if (!movie) return null

  return (
    <div className="relative h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={getImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white text-shadow">
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="text-white">{movie.vote_average.toFixed(1)}</span>
            </div>
            <span className="text-gray-300">
              {new Date(movie.release_date).getFullYear()}
            </span>
          </div>

          <p className="text-lg text-gray-200 line-clamp-3">
            {movie.overview}
          </p>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all transform hover:scale-105">
              <Play className="w-5 h-5 fill-current" />
              Play Trailer
            </button>
            <button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all">
              <Info className="w-5 h-5" />
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
