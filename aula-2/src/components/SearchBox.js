export default function SearchBox({ value, onChange }) {
  return (
    <label className="search-box">
      <span>Buscar heroi</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Nome, classe ou funcao"
      />
    </label>
  )
}
