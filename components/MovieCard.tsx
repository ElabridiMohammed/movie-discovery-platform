'use client'

import { Movie } from '@/types/movie'
import { getImageUrl } from '@/lib/tmdb'
import { useMovieStore } from '@/store/movieStore'
import { Star, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import toast from 'react-hot-toast'

interface MovieCardProps {
  movie: Movie
  priority?: boolean
}

export default function MovieCard({ movie, priority = false }: MovieCardProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovieStore()
  const inWatchlist = isInWatchlist(movie.id)

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (inWatchlist) {
      removeFromWatchlist(movie.id)
      toast.success('Removed from watchlist')
    } else {
      addToWatchlist(movie.id)
      toast.success('Added to watchlist')
    }
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative group cursor-pointer"
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-netflix-gray">
        <Image
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          fill
          className="object-cover"
          priority={priority}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <h3 className="text-white font-semibold line-clamp-2 text-sm">
              {movie.title}
            </h3>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs">
                <span className="text-yellow-500">★</span>
                <span className="text-white">{movie.vote_average.toFixed(1)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handleWatchlistToggle}
                  className="p-1.5 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-colors"
                >
                  <Star
                    className={`w-4 h-4 ${
                      inWatchlist ? 'fill-yellow-500 text-yellow-500' : 'text-white'
                    }`}
                  />
                </button>
                <button className="p-1.5 bg-netflix-red rounded-full hover:bg-red-700 transition-colors">
                  <Play className="w-4 h-4 text-white fill-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
