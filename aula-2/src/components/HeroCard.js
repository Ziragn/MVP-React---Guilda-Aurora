import { Link } from 'react-router-dom'
import Badge from './Badge'
import StatBar from './StatBar'

export default function HeroCard({ hero, onRecruit }) {
  return (
    <article className="hero-card">
      <div className="hero-avatar" style={{ '--hero-color': hero.color }}>
        <span>{hero.symbol}</span>
      </div>
      <div className="hero-card-body">
        <div className="card-title-row">
          <h3>{hero.name}</h3>
          <Badge color={hero.color}>{hero.class}</Badge>
        </div>
        <p>{hero.shortDescription}</p>
        <StatBar label="Nivel" value={hero.level * 10} />
      </div>
      <div className="card-actions">
        <Link className="details-link" to={`/hero/${hero.id}`} state={{ hero }} title="Ver detalhes do heroi">
          Detalhes
        </Link>
        <button onClick={() => onRecruit(hero)} title="Simular recrutamento para a equipe">
          Recrutar
        </button>
      </div>
    </article>
  )
}
