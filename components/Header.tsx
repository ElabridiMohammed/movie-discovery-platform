'use client'

import { Film, Search as SearchIcon } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black to-transparent">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-netflix-red p-2 rounded">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white group-hover:text-netflix-red transition-colors">
              CineDiscover
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-white hover:text-netflix-red transition-colors"
            >
              Home
            </Link>
            <Link
              href="/discover"
              className="text-white hover:text-netflix-red transition-colors"
            >
              Discover
            </Link>
            <Link
              href="/watchlist"
              className="text-white hover:text-netflix-red transition-colors"
            >
              My Watchlist
            </Link>
          </nav>

          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <SearchIcon className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </header>
  )
}
