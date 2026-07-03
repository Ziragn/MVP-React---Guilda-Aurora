import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => location.pathname === path

  return (
    <header className="site-header">
      <button className="brand-button" onClick={() => navigate('/')} title="Voltar para a pagina inicial">
        Guilda Aurora
      </button>
      <nav className="main-nav" aria-label="Navegacao principal">
        <Link className={isActive('/') ? 'active' : ''} to="/">Home</Link>
        <Link className={isActive('/heroes') ? 'active' : ''} to="/heroes">Herois</Link>
      </nav>
    </header>
  )
}
