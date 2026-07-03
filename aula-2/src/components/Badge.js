export default function Badge({ children, color }) {
  return (
    <span className="badge" style={{ '--badge-color': color }}>
      {children}
    </span>
  )
}
