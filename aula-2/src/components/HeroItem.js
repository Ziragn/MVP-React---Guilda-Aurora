import HeroCard from './HeroCard'

export default function HeroItem({ hero, onRecruit }) {
  return <HeroCard hero={hero} onRecruit={onRecruit} />
}
