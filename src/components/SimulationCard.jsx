import { NetworkCanvas } from './NetworkCanvas'

export function SimulationCard({
  title,
  description,
  positions,
  packets,
  metrics,
  logs,
  emptyLogText,
}) {
  return (
    <article className="sim-card">
      <div className="sim-card-header">
        <h2>{title}</h2>
        <p className="sim-card-description">{description}</p>
      </div>
      <NetworkCanvas positions={positions} packets={packets} />
      <ul className="metric-list">
        {metrics.map((item) => (
          <li key={item.label}>
            {item.label}: {item.value}
          </li>
        ))}
      </ul>
      <div className="log-box">
        {logs.length === 0 && <p>{emptyLogText}</p>}
        {logs.map((entry) => (
          <p key={entry.id}>
            [{entry.time}] {entry.message}
          </p>
        ))}
      </div>
    </article>
  )
}
