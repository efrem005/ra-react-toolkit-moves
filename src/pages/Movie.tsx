import { useParams, useNavigate } from "react-router"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { fetchMovieDetails, clearError } from "../features/movies/moviesSlice"
import { MovieDetailsComponent } from "../components/Movie/MovieDetails"
import { Error } from "../components/UI/Error"
import { useEffect } from "react"
import "./Movie.css"

export function MoviePage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const { selectedMovie, loading, error } = useAppSelector(
    state => state.movies,
  )

  useEffect(() => {
    if (id) {
      void dispatch(fetchMovieDetails(id))
    }
  }, [dispatch, id])

  const handleRetry = () => {
    dispatch(clearError())
    if (id) {
      void dispatch(fetchMovieDetails(id))
    }
  }

  const handleBack = () => {
    void navigate(-1)
  }

  return (
    <div className="movie-page">
      <button className="back-button" onClick={handleBack}>
        ← Назад
      </button>

      {error && <Error message={error} onRetry={handleRetry} />}

      {!error && (
        <MovieDetailsComponent
          movie={selectedMovie ?? undefined}
          loading={loading}
        />
      )}
    </div>
  )
}
