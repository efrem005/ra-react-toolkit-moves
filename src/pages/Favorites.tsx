import { FavoritesList } from "../components/Favorites/FavoritesList"
import "./Favorites.css"

export function FavoritesPage() {
  return (
    <div className="favorites-page">
      <h1 className="favorites-title">Избранные фильмы</h1>
      <FavoritesList />
    </div>
  )
}
