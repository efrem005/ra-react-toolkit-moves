import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { FilterSelect } from "../components/Search/FilterSelect"
import { MovieList } from "../components/Search/MovieList"
import { Pagination } from "../components/Search/Pagination"
import { SearchBar } from "../components/Search/SearchBar"
import { SortSelect } from "../components/Search/SortSelect"
import { Error } from "../components/UI/Error"
import {
  clearError,
  searchMovies,
  setCurrentPage,
  setFilterType,
  setSortBy,
} from "../features/movies/moviesSlice"
import { useDebounce } from "../hooks/useDebounce"
import "./Home.css"

export function Home() {
  const dispatch = useAppDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQueryParam = searchParams.get("search") ?? ""
  const pageParam = parseInt(searchParams.get("page") ?? "1")

  // Дебаунс для поискового запроса (500мс)
  const debouncedSearchQuery = useDebounce(searchQueryParam, 500)

  const {
    searchResults,
    loading,
    error,
    filterType,
    sortBy,
    currentPage,
    totalPages,
  } = useAppSelector(state => state.movies)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    if (debouncedSearchQuery) {
      void dispatch(
        searchMovies({ query: debouncedSearchQuery, page: pageParam }),
      )
      dispatch(setCurrentPage(pageParam))
      setHasSearched(true)
    }
  }, [dispatch, debouncedSearchQuery, pageParam])

  const handleRetry = () => {
    dispatch(clearError())
    if (searchQueryParam) {
      void dispatch(searchMovies({ query: searchQueryParam, page: 1 }))
    }
  }

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page))
    void dispatch(searchMovies({ query: debouncedSearchQuery, page }))
    // Сохраняем номер страницы в URL
    setSearchParams({ search: debouncedSearchQuery, page: page.toString() })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleFilterChange = (value: "movie" | "series" | "episode" | "") => {
    dispatch(setFilterType(value))
  }

  const handleSortChange = (
    value: "year-desc" | "year-asc" | "title-asc" | "title-desc",
  ) => {
    dispatch(setSortBy(value))
  }

  // Фильтрация результатов
  const filteredResults = searchResults.filter(movie => {
    if (!filterType) return true
    return movie.Type === filterType
  })

  const getEmptyMessage = () => {
    if (!filterType) return "Ничего не найдено"
    const typeLabels = {
      movie: "фильмов",
      series: "сериалов",
      episode: "эпизодов",
    }
    return `Нет ${typeLabels[filterType]}`
  }

  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="home-title">Поиск фильмов</h1>
        <p className="home-subtitle">
          Найдите свой любимый фильм с помощью OMDb API
        </p>
        <SearchBar initialValue={searchQueryParam} />
      </div>

      <div className="home-results">
        {error && <Error message={error} onRetry={handleRetry} />}

        {!error && searchResults.length > 0 && (
          <div className="movie-filters">
            <FilterSelect value={filterType} onChange={handleFilterChange} />
            <SortSelect value={sortBy} onChange={handleSortChange} />
          </div>
        )}

        {!error && !loading && hasSearched && filteredResults.length === 0 && (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h2>{getEmptyMessage()}</h2>
            <p>Попробуйте изменить поисковый запрос или фильтр</p>
          </div>
        )}

        {!error && (loading || searchResults.length > 0) && (
          <MovieList
            movies={searchResults}
            loading={loading}
            filterType={filterType}
            sortBy={sortBy}
          />
        )}

        {!error && totalPages > 1 && filteredResults.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  )
}
