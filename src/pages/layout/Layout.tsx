import { Link, Outlet, useNavigation } from "react-router"
import { ThemeToggle } from "../../components/UI/ThemeToggle"
import "./Layout.css"

export function Layout() {
  const navigation = useNavigation()
  const isLoading = navigation.state === "loading"

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <Link to="/ra-react-toolkit-moves/" className="app-logo">
            🎬 MovieSearch
          </Link>
          <nav className="app-nav">
            <Link to="/ra-react-toolkit-moves/" className="nav-link">
              Поиск
            </Link>
            <Link to="/ra-react-toolkit-moves/favorites" className="nav-link">
              Избранное
            </Link>
            <ThemeToggle />
          </nav>
        </div>
        {isLoading && <div className="navigation-progress" />}
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>© 2026 MovieSearch. Powered by OMDb API</p>
      </footer>
    </div>
  )
}
