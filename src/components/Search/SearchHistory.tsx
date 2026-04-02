import { useAppDispatch, useAppSelector } from "../../app/hooks"
import {
  addQuery,
  removeQuery,
  clearHistory,
} from "../../features/searchHistory/searchHistorySlice"
import "./SearchHistory.css"

type SearchHistoryProps = {
  onSelectQuery: (query: string) => void
}

export const SearchHistory = ({ onSelectQuery }: SearchHistoryProps) => {
  const dispatch = useAppDispatch()
  const queries = useAppSelector(state => state.searchHistory.queries)

  if (queries.length === 0) return null

  const handleSelect = (query: string) => {
    dispatch(addQuery(query)) // Переместить в начало
    onSelectQuery(query)
  }

  const handleRemove = (e: React.MouseEvent, index: number) => {
    e.stopPropagation()
    dispatch(removeQuery(index))
  }

  const handleClear = () => {
    dispatch(clearHistory())
  }

  return (
    <div className="search-history">
      <div className="search-history-header">
        <span className="search-history-title">🔍 История поиска</span>
        <button className="search-history-clear" onClick={handleClear}>
          Очистить
        </button>
      </div>
      <div className="search-history-list">
        {queries.map((query, index) => (
          <div
            key={`${query}-${String(index)}`}
            className="search-history-item"
            onClick={() => {
              handleSelect(query)
            }}
          >
            <span className="search-history-query">{query}</span>
            <button
              className="search-history-remove"
              onClick={e => {
                handleRemove(e, index)
              }}
              title="Удалить из истории"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
