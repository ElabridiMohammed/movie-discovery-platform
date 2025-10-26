# 🎬 CineDiscover - AI-Powered Movie Discovery Platform

A stunning Netflix-style movie discovery platform built with Next.js, TypeScript, and Tailwind CSS. Discover, search, and track your favorite movies with personalized recommendations and beautiful animations.

![CineDiscover](https://via.placeholder.com/1200x600/E50914/ffffff?text=CineDiscover+Movie+Platform)

## ✨ Features

### 🎥 Movie Discovery
- Trending, popular, and top-rated movies
- Advanced search with multiple filters
- Discover movies by genre, year, and rating
- Infinite scroll with lazy loading
- Real-time search results

### 🤖 Personalized Recommendations
- AI-powered recommendation algorithm
- Based on watchlist and viewing history
- Similar movies and suggestions
- Curated collections

### 🎨 Beautiful UI/UX
- Netflix-inspired design
- Smooth animations with Framer Motion
- Responsive and mobile-friendly
- Dark theme optimized for viewing
- Hover effects and micro-interactions

### 📺 Rich Movie Details
- High-quality posters and backdrops
- Cast and crew information
- User reviews and ratings
- YouTube trailer integration
- Similar movie suggestions

### 💾 Watchlist Management
- Save movies to personal watchlist
- Persistent local storage
- Quick add/remove functionality
- Watchlist page view

### ⌨️ Keyboard Shortcuts
- Quick navigation
- Search activation
- Movie selection
- Enhanced user experience

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State Management:** Zustand
- **API:** TMDB (The Movie Database)
- **Notifications:** React Hot Toast
- **Icons:** Lucide React
- **Infinite Scroll:** React Infinite Scroll Component

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-discovery-platform
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Get your TMDB API key:
   - Visit [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
   - Create an account and request an API key
   - Copy your API key

4. Create `.env.local` file:
```env
NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
NEXT_PUBLIC_TMDB_API_URL=https://api.themoviedb.org/3
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=your-repo-url)

1. Push your code to GitHub
2. Import to Vercel
3. Add environment variables (TMDB API key)
4. Deploy!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder
3. Set environment variables in Netlify dashboard

## 📁 Project Structure

```
movie-discovery-platform/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Hero.tsx              # Hero section
│   ├── MovieSection.tsx      # Movie carousel
│   ├── MovieCard.tsx         # Movie card component
│   └── SearchBar.tsx         # Search and filters
├── store/
│   └── movieStore.ts         # Zustand state
├── lib/
│   ├── tmdb.ts               # TMDB API functions
│   └── utils.ts              # Utility functions
├── types/
│   └── movie.ts              # TypeScript interfaces
└── public/                   # Static assets
```

## 🎯 Key Features Implementation

### Recommendation Algorithm
Simple but effective recommendation system:
1. Analyzes user's watchlist
2. Finds similar movies based on genres
3. Prioritizes highly-rated content
4. Filters out already-watched movies

### Performance Optimization
- Next.js Image optimization
- Lazy loading with intersection observer
- React Server Components
- Code splitting
- Memoization of expensive operations

### Search & Filtering
- Debounced search input
- Multiple filter combinations
- Sort by popularity, rating, release date
- Genre-based discovery
- Year and rating filters

## 🎬 API Integration

Uses TMDB API for:
- Movie data and metadata
- High-quality images
- Cast and crew information
- User reviews
- Video trailers
- Recommendations

### API Endpoints Used
- `/trending/movie/{time_window}` - Trending movies
- `/movie/popular` - Popular movies
- `/movie/top_rated` - Top rated movies
- `/movie/{id}` - Movie details
- `/movie/{id}/credits` - Cast information
- `/movie/{id}/videos` - Trailers
- `/movie/{id}/reviews` - User reviews
- `/search/movie` - Search movies
- `/discover/movie` - Discover with filters

## 📸 Screenshots

### Home Page
![Home](https://via.placeholder.com/800x500/141414/ffffff?text=Home+Page)

### Movie Details
![Details](https://via.placeholder.com/800x500/141414/ffffff?text=Movie+Details)

### Search & Filters
![Search](https://via.placeholder.com/800x500/141414/ffffff?text=Advanced+Search)

### Watchlist
![Watchlist](https://via.placeholder.com/800x500/141414/ffffff?text=My+Watchlist)

## 🔑 Keyboard Shortcuts

- `/` - Focus search
- `Esc` - Close modals
- Arrow keys - Navigate movies
- Enter - Select movie

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [TMDB](https://www.themoviedb.org/) for the amazing API
- [Next.js](https://nextjs.org/) for the React framework
- [Framer Motion](https://www.framer.com/motion/) for animations
- Netflix for the design inspiration

---

**Built with ❤️ for movie lovers**
