import { configureStore } from "@reduxjs/toolkit"
import moviesReducer from "../features/movies/moviesSlice"
import searchHistoryReducer from "../features/searchHistory/searchHistorySlice"
import themeReducer from "../features/theme/themeSlice"

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    searchHistory: searchHistoryReducer,
    theme: themeReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
