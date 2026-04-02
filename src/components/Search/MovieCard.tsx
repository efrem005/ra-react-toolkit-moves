import { Link } from "react-router"
import type { MovieSearchResult } from "../../types/movie"
import "./MovieCard.css"

type MovieCardProps = {
  movie: MovieSearchResult
}

const PLACEHOLDER_SRC = "/ra-react-toolkit-moves/placeholder-poster.svg"

export const MovieCard = ({ movie }: MovieCardProps) => {
  const posterSrc =
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER_SRC

  return (
    <Link
      to={`/ra-react-toolkit-moves/movie/${movie.imdbID}`}
      className="movie-card"
    >
      <div className="movie-card-poster">
        <img
          src={posterSrc}
          alt={movie.Title}
          onError={e => {
            const img = e.currentTarget
            if (!img.src.endsWith(PLACEHOLDER_SRC)) {
              img.src = PLACEHOLDER_SRC
            }
          }}
        />
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <p className="movie-card-meta">
          <span className="movie-card-year">{movie.Year}</span>
          <span className="movie-card-type">{movie.Type}</span>
        </p>
      </div>
    </Link>
  )
}
