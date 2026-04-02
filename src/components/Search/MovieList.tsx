import type { MovieSearchResult } from "../../types/movie"
import { MovieCard } from "./MovieCard"
import { Skeleton } from "../UI/Skeleton"
import "./MovieList.css"

type MovieListProps = {
  movies: MovieSearchResult[]
  loading: boolean
  filterType?: "movie" | "series" | "episode" | ""
  sortBy?: "year-desc" | "year-asc" | "title-asc" | "title-desc"
}

// Функция фильтрации
const filterMovies = (
  movies: MovieSearchResult[],
  filterType: string,
): MovieSearchResult[] => {
  if (!filterType) return movies
  return movies.filter(movie => movie.Type === filterType)
}

// Функция сортировки
const sortMovies = (
  movies: MovieSearchResult[],
  sortBy: string,
): MovieSearchResult[] => {
  return [...movies].sort((a, b) => {
    switch (sortBy) {
      case "year-desc":
        return parseInt(b.Year) - parseInt(a.Year)
      case "year-asc":
        return parseInt(a.Year) - parseInt(b.Year)
      case "title-asc":
        return a.Title.localeCompare(b.Title)
      case "title-desc":
        return b.Title.localeCompare(a.Title)
      default:
        return 0
    }
  })
}

export const MovieList = ({
  movies,
  loading,
  filterType = "",
  sortBy = "year-desc",
}: MovieListProps) => {
  if (loading) {
    return (
      <div className="movie-list movie-list-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="movie-card">
            <div className="movie-card-poster">
              <Skeleton variant="rectangular" width="100%" height="100%" />
            </div>
            <div className="movie-card-info">
              <Skeleton width="80%" />
              <div style={{ marginTop: "8px" }}>
                <Skeleton width="40%" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Удаляем дубликаты по imdbID перед фильтрацией
  const uniqueMovies = Array.from(
    new Map(movies.map(movie => [movie.imdbID, movie])).values(),
  )

  // Применяем фильтрацию и сортировку
  const filteredMovies = filterMovies(uniqueMovies, filterType)
  const sortedMovies = sortMovies(filteredMovies, sortBy)

  if (sortedMovies.length === 0) {
    return null
  }

  return (
    <div className="movie-list movie-list-grid">
      {sortedMovies.map(movie => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  )
}
