import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CineDiscover - AI-Powered Movie Discovery Platform',
  description: 'Discover, explore, and track your favorite movies with personalized recommendations and stunning visuals.',
  keywords: 'movies, cinema, films, discover, recommendations, reviews, trailers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#2F2F2F',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}
