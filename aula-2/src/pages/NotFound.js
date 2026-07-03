import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Feedback from '../components/Feedback'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="page-shell">
      <Header />
      <main className="not-found">
        <Feedback type="warning">404 - rota nao encontrada</Feedback>
        <h1>Esta trilha nao existe no mapa.</h1>
        <p>Volte para a lista de herois e escolha uma missao valida.</p>
        <button onClick={() => navigate('/heroes')}>Ver herois</button>
      </main>
    </div>
  )
}
