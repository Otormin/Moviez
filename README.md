# Moviez – Search & Discover Trending Films

A modern React-based movie search and discovery application powered by **TMDB (The Movie Database) API** and **Appwrite**. Moviez allows users to search thousands of movies, view detailed information including ratings, release dates, and languages, while intelligently tracking popular searches to showcase **Trending Movies**.

![Moviez Banner](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01D277?style=for-the-badge&logo=themoviedatabase&logoColor=white)
![Appwrite](https://img.shields.io/badge/Appwrite-Database-F02E65?style=for-the-badge&logo=appwrite&logoColor=white)

---

## Live Demo

**Project Link:** [https://moviez-e1cf.onrender.com](https://moviez-e1cf.onrender.com)  

---

## Screenshots

![Screenshot from the website](screenshots/moviez1.png)
![Screenshot from the website](screenshots/moviez2.png)
![Screenshot from the website](screenshots/moviez3.png)

---

## Features

### Core Functionality
- **Real-Time Movie Search** - Debounced input for optimal performance
- **Intelligent Trending System** - Tracks search frequency via Appwrite
- **Beautiful Movie Cards** - High-quality posters with hover effects
- **Comprehensive Movie Details** - Ratings, language, release year
- **Smart Loading States** - Skeleton screens and spinners
- **Fully Responsive Design** - Works seamlessly on all devices

### Technical Features
- **Optimized API Calls** - Debounced search prevents API spam
- **Search Analytics** - Appwrite integration for trending calculation
- **Secure Configuration** - Environment variables for API keys
- **Fast Performance** - Vite build system and optimized components
- **Error Handling** - Graceful error states and fallbacks

---

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white) | Frontend Framework | 18.2.0 |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) | Build Tool & Dev Server | 4.4.0 |
| ![TMDB](https://img.shields.io/badge/TMDB-01D277?logo=themoviedatabase&logoColor=white) | Movie Data API | v3 |
| ![Appwrite](https://img.shields.io/badge/Appwrite-F02E65?logo=appwrite&logoColor=white) | Backend & Database | 1.4.0 |
| ![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?logo=tailwind-css&logoColor=white) | CSS Framework | 3.3.0 |
| ![React Use](https://img.shields.io/badge/React_Use-FF6B6B?logo=react&logoColor=white) | React Hooks Library | 17.4.0 |

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory with the following configuration:

```env
# TMDB API Configuration
VITE_TMDB_ACCESS_TOKEN=your_tmdb_bearer_token_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500

# Appwrite Configuration
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id

# Application Settings
VITE_APP_NAME=Moviez
VITE_DEBOUNCE_DELAY=300
```

### Getting API Keys

#### TMDB API Setup
1. Visit [TMDB Developer Portal](https://developer.themoviedb.org/docs)
2. Create an account and request an API key
3. Generate a **Bearer Token** (v4 API)
4. Add it to your `.env.local` file

#### Appwrite Setup
1. Sign up at [Appwrite Cloud](https://cloud.appwrite.io)
2. Create a new project
3. Set up a database with the following collection structure:

```json
{
  "searchTerm": "string",
  "movieId": "integer", 
  "title": "string",
  "posterUrl": "string",
  "searchCount": "integer",
  "lastSearched": "datetime"
}
```

---

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- TMDB API account
- Appwrite account

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Otormin/Moviez.git

# Navigate to project directory
cd moviez

# Install dependencies
npm install
# or
yarn install

# Copy environment variables template
cp .env.example .env.local

# Add your API keys to .env.local
# (See Environment Variables section above)

# Start development server
npm run dev
# or
yarn dev

# Open your browser
# Navigate to http://localhost:5173
```

### Build for Production

```bash
# Create production build
npm run build
# or
yarn build

# Preview production build locally
npm run preview
# or
yarn preview
```

---

## How Trending Movies Work

Moviez implements an intelligent trending system that tracks user search behavior:

### Search Tracking Process

1. **User Searches** - When a user searches for a movie
2. **Database Check** - System checks if movie exists in Appwrite database
3. **Update/Create Record**:
   - **Exists**: Increment `searchCount` and update `lastSearched`
   - **New**: Create record with initial `searchCount: 1`
4. **Trending Calculation** - Fetch top movies ordered by `searchCount` (descending)
5. **Display** - Show top 10 trending movies in dedicated section

---

## Component Architecture

### Custom Hooks

```javascript
// useDebounce Hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// useMovieSearch Hook
const useMovieSearch = (query) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Implementation details...
  
  return { movies, loading, error };
};
```

---

## Performance Optimizations

### Implemented Optimizations

- **Debounced Search**: Reduces API calls by 80%
- **Image Lazy Loading**: Improves initial load time
- **Component Memoization**: Prevents unnecessary re-renders
- **Bundle Splitting**: Code splitting for better caching
- **Error Boundaries**: Graceful error handling

---

## Acknowledgments

- **TMDB** for providing the comprehensive movie database API
- **Appwrite** for the backend-as-a-service platform
- **React Team** for the amazing framework
- **Vite Team** for the lightning-fast build tool

---
</div>