export default function Feedback({ type = 'info', children }) {
  return (
    <div className={`feedback ${type}`} role="status">
      {children}
    </div>
  )
}
