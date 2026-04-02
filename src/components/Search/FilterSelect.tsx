import "./FilterSelect.css"

type FilterSelectProps = {
  value: string
  onChange: (value: "movie" | "series" | "episode" | "") => void
}

export const FilterSelect = ({ value, onChange }: FilterSelectProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as "movie" | "series" | "episode" | "")
  }

  return (
    <div className="filter-select">
      <label htmlFor="filter-type">Тип:</label>
      <select id="filter-type" value={value} onChange={handleChange}>
        <option value="">Все типы</option>
        <option value="movie">Фильмы</option>
        <option value="series">Сериалы</option>
        <option value="episode">Эпизоды</option>
      </select>
    </div>
  )
}
