import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { toggleTheme } from "../../features/theme/themeSlice"
import "./ThemeToggle.css"

export const ThemeToggle = () => {
  const dispatch = useAppDispatch()
  const theme = useAppSelector(state => state.theme.theme)

  const handleToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <button
      className="theme-toggle"
      onClick={handleToggle}
      title="Переключить тему"
    >
      {theme === "light" ? (
        <span className="theme-icon">🌙</span>
      ) : (
        <span className="theme-icon">☀️</span>
      )}
    </button>
  )
}
