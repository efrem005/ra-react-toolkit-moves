import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { useNavigate } from "react-router"
import { useAppDispatch } from "../../app/hooks"
import { addQuery } from "../../features/searchHistory/searchHistorySlice"
import { SearchHistory } from "./SearchHistory"
import "./SearchBar.css"

type SearchBarProps = {
  initialValue?: string
}

export const SearchBar = ({ initialValue = "" }: SearchBarProps) => {
  const [query, setQuery] = useState(initialValue)
  const [showHistory, setShowHistory] = useState(false)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault()
    if (query.trim()) {
      dispatch(addQuery(query.trim()))
      // Используем относительный путь с ?search=
      void navigate(`?search=${encodeURIComponent(query.trim())}`)
      setShowHistory(false)
    }
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
    setShowHistory(true)
  }

  const handleSelectQuery = (selectedQuery: string) => {
    setQuery(selectedQuery)
    dispatch(addQuery(selectedQuery))
    void navigate(`?search=${encodeURIComponent(selectedQuery)}`)
    setShowHistory(false)
  }

  const handleBlur = () => {
    setTimeout(() => {
      setShowHistory(false)
    }, 200)
  }

  return (
    <div className="search-bar-container">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск фильмов..."
          value={query}
          onChange={handleChange}
          onFocus={() => {
            setShowHistory(true)
          }}
          onBlur={handleBlur}
        />
        <button type="submit" className="search-button">
          Найти
        </button>
      </form>
      {showHistory && <SearchHistory onSelectQuery={handleSelectQuery} />}
    </div>
  )
}
