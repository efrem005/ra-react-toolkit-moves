import type { PayloadAction } from "@reduxjs/toolkit"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type {
  MovieDetails,
  MovieSearchResult,
  SearchResponse,
} from "../../types/movie"
import { moviesAPI } from "./moviesApi"

export type MoviesState = {
  searchResults: MovieSearchResult[]
  selectedMovie: MovieDetails | null
  favorites: MovieDetails[]
  loading: boolean
  error: string | null
  filterType: "movie" | "series" | "episode" | ""
  sortBy: "year-desc" | "year-asc" | "title-asc" | "title-desc"
  currentPage: number
  totalPages: number
  totalResults: number
}

// Thunk для поиска фильмов
export const searchMovies = createAsyncThunk<
  SearchResponse,
  { query: string; page: number },
  { rejectValue: string }
>("movies/searchMovies", async ({ query, page }, { rejectWithValue }) => {
  try {
    const response = await moviesAPI.searchMovies(query, page)
    if (response.Error) {
      return rejectWithValue(response.Error)
    }
    return response
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to search movies",
    )
  }
})

// Thunk для получения деталей фильма
export const fetchMovieDetails = createAsyncThunk<
  MovieDetails,
  string,
  { rejectValue: string }
>("movies/fetchMovieDetails", async (imdbId, { rejectWithValue }) => {
  try {
    return await moviesAPI.getMovieDetails(imdbId)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to fetch movie details",
    )
  }
})

// Загрузка избранного из localStorage
const loadFavoritesFromStorage = (): MovieDetails[] => {
  try {
    const stored = localStorage.getItem("favorites")
    return stored ? (JSON.parse(stored) as MovieDetails[]) : []
  } catch {
    return []
  }
}

// Сохранение избранного в localStorage
const saveFavoritesToStorage = (favorites: MovieDetails[]) => {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites))
  } catch (error) {
    console.error("Failed to save favorites to localStorage:", error)
  }
}

const initialState: MoviesState = {
  searchResults: [],
  selectedMovie: null,
  favorites: loadFavoritesFromStorage(),
  loading: false,
  error: null,
  filterType: "",
  sortBy: "year-desc",
  currentPage: 1,
  totalPages: 0,
  totalResults: 0,
}

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<MovieDetails>) => {
      const exists = state.favorites.some(
        (fav: MovieDetails) => fav.imdbID === action.payload.imdbID,
      )
      if (!exists) {
        state.favorites.push(action.payload)
        saveFavoritesToStorage(state.favorites)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        (fav: MovieDetails) => fav.imdbID !== action.payload,
      )
      saveFavoritesToStorage(state.favorites)
    },
    clearError: state => {
      state.error = null
    },
    clearSearchResults: state => {
      state.searchResults = []
      state.error = null
    },
    setFilterType: (
      state,
      action: PayloadAction<"movie" | "series" | "episode" | "">,
    ) => {
      state.filterType = action.payload
      state.currentPage = 1 // Сброс на первую страницу при изменении фильтра
    },
    setSortBy: (
      state,
      action: PayloadAction<
        "year-desc" | "year-asc" | "title-asc" | "title-desc"
      >,
    ) => {
      state.sortBy = action.payload
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(searchMovies.pending, (state, action) => {
        state.loading = true
        state.error = null
        if (action.meta.arg.page === 1 || state.currentPage !== action.meta.arg.page) {
          state.searchResults = []
        }
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false
        state.searchResults = action.payload.Search
        state.totalResults = parseInt(action.payload.totalResults) || 0
        state.totalPages = Math.ceil((state.totalResults || 0) / 10)
        state.currentPage = action.meta.arg.page
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false
        state.searchResults = []
        state.error = action.payload ?? "Failed to search movies"
      })
      .addCase(fetchMovieDetails.pending, state => {
        state.loading = true
        state.error = null
        state.selectedMovie = null
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false
        state.selectedMovie = action.payload
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false
        state.error =
          action.payload ?? "Не удалось получить информацию о фильме"
      })
  },
})

export const {
  addToFavorites,
  removeFromFavorites,
  clearError,
  clearSearchResults,
  setFilterType,
  setSortBy,
  setCurrentPage,
} = moviesSlice.actions

export default moviesSlice.reducer
