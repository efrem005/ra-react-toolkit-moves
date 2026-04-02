import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { removeFromFavorites } from "../../features/movies/moviesSlice"
import { Skeleton } from "../UI/Skeleton"
import "./FavoritesList.css"

type FavoritesListProps = {
  loading?: boolean
}

const PLACEHOLDER_SRC = "/ra-react-toolkit-moves/placeholder-poster.svg"

export const FavoritesList = ({ loading = false }: FavoritesListProps) => {
  const dispatch = useAppDispatch()
  const favorites = useAppSelector(state => state.movies.favorites)

  if (loading) {
    return (
      <div className="favorites-list favorites-grid">
        {Array.from({ length: 4 }).map((_, i) => (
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

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="favorites-empty-icon">📚</div>
        <h2>Нет избранных фильмов</h2>
        <p>Добавьте фильмы в избранное, чтобы они появились здесь</p>
      </div>
    )
  }

  const handleRemove = (imdbId: string) => {
    dispatch(removeFromFavorites(imdbId))
  }

  return (
    <div className="favorites-list favorites-grid">
      {favorites.map(movie => (
        <div key={movie.imdbID} className="favorite-card">
          <a
            href={`/ra-react-toolkit-moves/movie/${movie.imdbID}`}
            className="favorite-card-link"
          >
            <div className="favorite-card-poster">
              <img
                src={
                  movie.Poster && movie.Poster !== "N/A"
                    ? movie.Poster
                    : PLACEHOLDER_SRC
                }
                alt={movie.Title}
                onError={e => {
                  const img = e.currentTarget
                  if (!img.src.endsWith(PLACEHOLDER_SRC)) {
                    img.src = PLACEHOLDER_SRC
                  }
                }}
              />
            </div>
            <div className="favorite-card-info">
              <h3 className="favorite-card-title">{movie.Title}</h3>
              <p className="favorite-card-meta">
                <span>{movie.Year}</span>
                <span>•</span>
                <span>{movie.Type}</span>
              </p>
            </div>
          </a>
          <button
            className="favorite-remove-btn"
            onClick={() => {
              handleRemove(movie.imdbID)
            }}
            title="Удалить из избранного"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}
