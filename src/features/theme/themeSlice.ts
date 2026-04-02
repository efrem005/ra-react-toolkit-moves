import type { PayloadAction } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"

export type Theme = "light" | "dark"

type ThemeState = {
  theme: Theme
}

// Загрузка темы из localStorage
const loadThemeFromStorage = (): Theme => {
  const stored = localStorage.getItem("theme")
  if (stored === "light" || stored === "dark") {
    return stored
  }
  return "light"
}

// Сохранение темы в localStorage
const saveThemeToStorage = (theme: Theme) => {
  try {
    localStorage.setItem("theme", theme)
  } catch (error) {
    console.error("Failed to save theme to localStorage:", error)
  }
}

const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute("data-theme", theme)
}

const initialState: ThemeState = {
  theme: loadThemeFromStorage(),
}

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: state => {
      state.theme = state.theme === "light" ? "dark" : "light"
      saveThemeToStorage(state.theme)
      applyTheme(state.theme)
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload
      saveThemeToStorage(action.payload)
      applyTheme(action.payload)
    },
  },
})

applyTheme(initialState.theme)

export const { toggleTheme, setTheme } = themeSlice.actions

export default themeSlice.reducer
