export function ControlPanel({
  payload,
  setPayload,
  topic,
  setTopic,
  networkDelay,
  setNetworkDelay,
  burstCount,
  setBurstCount,
}) {
  return (
    <section className="control-panel">
      <div className="control-group">
        <label htmlFor="payload">Payload pesan</label>
        <input
          id="payload"
          value={payload}
          onChange={(event) => setPayload(event.target.value)}
          placeholder="Masukkan payload"
        />
      </div>
      <div className="control-group">
        <label htmlFor="topic">Topik pub/sub</label>
        <input id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} />
      </div>
      <div className="control-group">
        <label htmlFor="delay">Delay jaringan: {networkDelay} ms</label>
        <input
          id="delay"
          type="range"
          min={200}
          max={2000}
          step={100}
          value={networkDelay}
          onChange={(event) => setNetworkDelay(Number(event.target.value))}
        />
      </div>
      <div className="control-group">
        <label htmlFor="burst">Jumlah burst</label>
        <input
          id="burst"
          type="number"
          min={1}
          max={10}
          value={burstCount}
          onChange={(event) => setBurstCount(Number(event.target.value))}
        />
      </div>
    </section>
  )
}
