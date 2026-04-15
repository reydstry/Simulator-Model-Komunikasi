export function NetworkCanvas({ positions, packets }) {
  return (
    <div className="network-canvas">
      {Object.entries(positions).map(([name, pos]) => (
        <div key={name} className="node" style={{ left: pos.x, top: pos.y }}>
          {name}
        </div>
      ))}
      {packets.map((packet) => (
        <div
          key={packet.id}
          className="packet"
          style={{
            left: packet.targetX,
            top: packet.targetY,
            '--dx': `${packet.x - packet.targetX}px`,
            '--dy': `${packet.y - packet.targetY}px`,
            '--packet-color': packet.color,
            '--packet-duration': `${packet.duration}ms`,
          }}
        >
          {packet.label}
        </div>
      ))}
    </div>
  )
}
