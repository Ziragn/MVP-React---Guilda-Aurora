import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import HeroCard from '../components/HeroCard'
import SearchBox from '../components/SearchBox'
import Feedback from '../components/Feedback'
import heroesData from '../data/heroes.json'

export default function Heroes() {
  const [heroes, setHeroes] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroes(heroesData.heroes)
      setLoading(false)
    }, 600)

    return () => clearTimeout(timer)
  }, [])

  const filteredHeroes = useMemo(() => {
    const term = search.trim().toLowerCase()

    if (!term) {
      return heroes
    }

    return heroes.filter((hero) => {
      return (
        hero.name.toLowerCase().includes(term) ||
        hero.class.toLowerCase().includes(term) ||
        hero.role.toLowerCase().includes(term)
      )
    })
  }, [heroes, search])

  const handleRecruit = (hero) => {
    setMessage(`${hero.name} entrou na sua equipe temporaria.`)
  }

  return (
    <div className="page-shell">
      <Header />
      <main className="heroes-page">
        <section className="page-heading">
          <div>
            <p className="eyebrow">Mural da guilda</p>
            <h1>Herois disponiveis</h1>
          </div>
          <SearchBox value={search} onChange={setSearch} />
        </section>

        {loading && <Feedback>Buscando herois no JSON local...</Feedback>}
        {message && <Feedback type="success">{message}</Feedback>}
        {!loading && filteredHeroes.length === 0 && (
          <Feedback type="warning">Nenhum heroi encontrado para essa busca.</Feedback>
        )}

        <section className="heroes-grid">
          {filteredHeroes.map((hero) => (
            <HeroCard key={hero.id} hero={hero} onRecruit={handleRecruit} />
          ))}
        </section>
      </main>
    </div>
  )
}
