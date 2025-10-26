'use client'

import { Search, Filter } from 'lucide-react'
import { useMovieStore } from '@/store/movieStore'
import { useState } from 'react'

export default function SearchBar() {
  const { searchFilters, setSearchFilters, performSearch } = useMovieStore()
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    performSearch()
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchFilters.query}
            onChange={(e) => setSearchFilters({ query: e.target.value })}
            placeholder="Search for movies..."
            className="w-full pl-12 pr-4 py-3 bg-netflix-gray border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red transition-all"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="px-6 py-3 bg-netflix-gray border border-gray-700 rounded-lg text-white hover:bg-netflix-gray/80 transition-colors flex items-center gap-2"
        >
          <Filter className="w-5 h-5" />
          Filters
        </button>
        <button
          type="submit"
          className="px-8 py-3 bg-netflix-red rounded-lg text-white font-semibold hover:bg-red-700 transition-colors"
        >
          Search
        </button>
      </form>

      {showFilters && (
        <div className="bg-netflix-gray border border-gray-700 rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Year
              </label>
              <input
                type="number"
                value={searchFilters.year}
                onChange={(e) => setSearchFilters({ year: e.target.value })}
                placeholder="e.g. 2023"
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-netflix-red"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Sort By
              </label>
              <select
                value={searchFilters.sortBy}
                onChange={(e) => setSearchFilters({ sortBy: e.target.value })}
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
              >
                <option value="popularity.desc">Most Popular</option>
                <option value="vote_average.desc">Highest Rated</option>
                <option value="release_date.desc">Newest</option>
                <option value="revenue.desc">Highest Revenue</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Minimum Rating
              </label>
              <input
                type="number"
                min="0"
                max="10"
                step="0.5"
                value={searchFilters.minRating}
                onChange={(e) =>
                  setSearchFilters({ minRating: parseFloat(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
