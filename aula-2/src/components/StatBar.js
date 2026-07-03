export default function StatBar({ label, value }) {
  return (
    <div className="stat-bar">
      <div className="stat-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="stat-track">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
