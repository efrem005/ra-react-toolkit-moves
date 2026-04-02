import { createBrowserRouter } from "react-router"
import { FavoritesPage } from "./pages/Favorites"
import { Home } from "./pages/Home"
import { MoviePage } from "./pages/Movie"
import { Layout } from "./pages/layout/Layout"

export { FavoritesPage, Home, Layout, MoviePage }

const router = createBrowserRouter([
  {
    path: "/ra-react-toolkit-moves",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/ra-react-toolkit-moves/movie/:id",
        element: <MoviePage />,
      },
      {
        path: "/ra-react-toolkit-moves/favorites",
        element: <FavoritesPage />,
      },
    ],
  },
])

export default router
