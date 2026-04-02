import { useAppDispatch, useAppSelector } from "../../app/hooks"
import {
  addToFavorites,
  removeFromFavorites,
} from "../../features/movies/moviesSlice"
import type { MovieDetails } from "../../types/movie"
import { ShareButton } from "../UI/ShareButton"
import { Skeleton } from "../UI/Skeleton"
import "./MovieDetails.css"

type MovieDetailsComponentProps = {
  movie?: MovieDetails
  loading?: boolean
}

const PLACEHOLDER_SRC = "/ra-react-toolkit-moves/placeholder-poster.svg"

export const MovieDetailsComponent = ({
  movie,
  loading = false,
}: MovieDetailsComponentProps) => {
  const dispatch = useAppDispatch()
  const favorites = useAppSelector(state => state.movies.favorites)

  if (loading) {
    return (
      <div className="movie-details">
        <div className="movie-details-header">
          <Skeleton variant="rectangular" width="300px" height="450px" />
          <div className="movie-details-info">
            <Skeleton width="80%" />
            <div style={{ marginTop: "16px" }}>
              <Skeleton width="40%" />
            </div>
            <div style={{ marginTop: "24px" }}>
              <Skeleton width="100%" />
              <Skeleton width="100%" />
              <Skeleton width="60%" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!movie) {
    return null
  }

  const isFavorite = favorites.some(fav => fav.imdbID === movie.imdbID)
  const posterSrc =
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER_SRC
  const movieUrl = window.location.href

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.imdbID))
    } else {
      dispatch(addToFavorites(movie))
    }
  }

  return (
    <div className="movie-details">
      <div className="movie-details-header">
        <div className="movie-details-poster">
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
        <div className="movie-details-info">
          <h1 className="movie-details-title">{movie.Title}</h1>
          <p className="movie-details-meta">
            <span>{movie.Year}</span>
            <span>•</span>
            <span>{movie.Rated}</span>
            <span>•</span>
            <span>{movie.Runtime}</span>
          </p>
          <p className="movie-details-genre">{movie.Genre}</p>

          <div className="movie-details-ratings">
            {movie.Ratings.map((rating, index) => (
              <div key={index} className="movie-details-rating">
                <span className="rating-source">{rating.Source}</span>
                <span className="rating-value">{rating.Value}</span>
              </div>
            ))}
          </div>

          <p className="movie-details-plot">{movie.Plot}</p>

          <div className="movie-details-credits">
            <p>
              <strong>Режиссер:</strong> {movie.Director}
            </p>
            <p>
              <strong>Актеры:</strong> {movie.Actors}
            </p>
            <p>
              <strong>Язык:</strong> {movie.Language}
            </p>
            <p>
              <strong>Страна:</strong> {movie.Country}
            </p>
            <p>
              <strong>Награды:</strong> {movie.Awards}
            </p>
          </div>

          <button
            className={`movie-details-favorite-btn ${isFavorite ? "is-favorite" : ""}`}
            onClick={handleToggleFavorite}
          >
            {isFavorite ? "★ Удалить из избранного" : "☆ Добавить в избранное"}
          </button>

          <ShareButton
            url={movieUrl}
            title={movie.Title}
            text={`Посмотри фильм "${movie.Title}" (${movie.Year}) - ${movie.Genre}`}
          />
        </div>
      </div>
    </div>
  )
}
