import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Badge from '../components/Badge'
import banner from '../assets/guild-banner.png'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="page-shell">
      <Header />
      <main>
        <section className="home-hero">
          <img src={banner} alt="Guilda de herois em um salao de fantasia" />
          <div className="hero-copy">
            <Badge color="#c79a2b">MVP React</Badge>
            <h1>Guilda Aurora</h1>
            <p>
              Monte uma equipe simples de RPG, consulte classes diferentes e veja os detalhes de cada heroi.
            </p>
            <button onClick={() => navigate('/heroes')} title="Abrir lista de herois">
              Explorar herois
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
