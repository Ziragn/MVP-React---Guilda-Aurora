import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Badge from '../components/Badge'
import Feedback from '../components/Feedback'
import StatBar from '../components/StatBar'
import heroesData from '../data/heroes.json'

export default function HeroDetails() {
  const { state } = useLocation()
  const { id } = useParams()
  const navigate = useNavigate()
  const heroFromJson = heroesData.heroes.find((item) => item.id === Number(id))
  const hero = state?.hero || heroFromJson

  if (!hero) {
    return (
      <div className="page-shell">
        <Header />
        <main className="not-found">
          <Feedback type="warning">Heroi nao encontrado.</Feedback>
          <button onClick={() => navigate('/heroes')}>Voltar para herois</button>
        </main>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <Header />
      <main className="detail-page">
        <button className="back-button" onClick={() => navigate('/heroes')} title="Voltar para a lista">
          Voltar
        </button>

        <section className="detail-panel">
          <div className="detail-avatar" style={{ '--hero-color': hero.color }}>
            <span>{hero.symbol}</span>
          </div>

          <div className="detail-info">
            <Badge color={hero.color}>{hero.class}</Badge>
            <h1>{hero.name}</h1>
            <p>{hero.description}</p>
            <div className="detail-meta">
              <span>Funcao: {hero.role}</span>
              <span>Origem: {hero.origin}</span>
              <span>Nivel: {hero.level}</span>
            </div>
          </div>
        </section>

        <section className="detail-grid">
          <div className="detail-box">
            <h2>Atributos</h2>
            <StatBar label="Ataque" value={hero.stats.attack} />
            <StatBar label="Defesa" value={hero.stats.defense} />
            <StatBar label="Magia" value={hero.stats.magic} />
            <StatBar label="Velocidade" value={hero.stats.speed} />
          </div>

          <div className="detail-box">
            <h2>Habilidades</h2>
            <ul className="skill-list">
              {hero.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <Feedback type="success">
              useParams capturou o ID {id}; useLocation trouxe dados quando voce veio pelo card.
            </Feedback>
          </div>
        </section>
      </main>
    </div>
  )
}
