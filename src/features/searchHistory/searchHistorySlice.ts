import type { PayloadAction } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"

export type SearchHistoryState = {
  queries: string[]
  maxHistory: number
}

// Загрузка истории из localStorage
const loadHistoryFromStorage = (): string[] => {
  try {
    const stored = localStorage.getItem("searchHistory")
    return stored ? (JSON.parse(stored) as string[]) : []
  } catch {
    return []
  }
}

// Сохранение истории в localStorage
const saveHistoryToStorage = (queries: string[]) => {
  try {
    localStorage.setItem("searchHistory", JSON.stringify(queries))
  } catch (error) {
    console.error("Failed to save search history to localStorage:", error)
  }
}

const initialState: SearchHistoryState = {
  queries: loadHistoryFromStorage(),
  maxHistory: 10,
}

const searchHistorySlice = createSlice({
  name: "searchHistory",
  initialState,
  reducers: {
    addQuery: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim()
      if (query) {
        // Удаляем если уже есть и добавляем в начало
        state.queries = [
          query,
          ...state.queries.filter(q => q !== query),
        ].slice(0, state.maxHistory)
        saveHistoryToStorage(state.queries)
      }
    },
    removeQuery: (state, action: PayloadAction<number>) => {
      state.queries.splice(action.payload, 1)
      saveHistoryToStorage(state.queries)
    },
    clearHistory: state => {
      state.queries = []
      saveHistoryToStorage([])
    },
  },
})

export const { addQuery, removeQuery, clearHistory } =
  searchHistorySlice.actions

export default searchHistorySlice.reducer
