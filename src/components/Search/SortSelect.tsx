import "./SortSelect.css"

type SortSelectProps = {
  value: string
  onChange: (
    value: "year-desc" | "year-asc" | "title-asc" | "title-desc",
  ) => void
}

export const SortSelect = ({ value, onChange }: SortSelectProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(
      e.target.value as "year-desc" | "year-asc" | "title-asc" | "title-desc",
    )
  }

  return (
    <div className="sort-select">
      <label htmlFor="sort-by">Сортировка:</label>
      <select id="sort-by" value={value} onChange={handleChange}>
        <option value="year-desc">По году (сначала новые)</option>
        <option value="year-asc">По году (сначала старые)</option>
        <option value="title-asc">По названию (А-Я)</option>
        <option value="title-desc">По названию (Я-А)</option>
      </select>
    </div>
  )
}
