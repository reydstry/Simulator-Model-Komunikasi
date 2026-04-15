export function ComparisonTable({ rrMetrics, psMetrics, rrThroughput, psThroughput }) {
  return (
    <section className="comparison-card">
      <h2>Analisis Perbandingan</h2>
      <table>
        <thead>
          <tr>
            <th>Metrik</th>
            <th>Request-Response</th>
            <th>Publish-Subscribe</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pola komunikasi</td>
            <td>Sinkron, 1 client menunggu 1 response</td>
            <td>Asinkron, 1 event ke banyak subscriber</td>
          </tr>
          <tr>
            <td>Efisiensi saat beban tinggi</td>
            <td>Bergantung latensi round-trip</td>
            <td>Lebih scalable untuk distribusi event</td>
          </tr>
          <tr>
            <td>Latensi rata-rata simulasi</td>
            <td>{rrMetrics.avgLatencyMs} ms</td>
            <td>{psMetrics.avgLatencyMs} ms</td>
          </tr>
          <tr>
            <td>Throughput simulasi</td>
            <td>{rrThroughput} msg/s</td>
            <td>{psThroughput} msg/s</td>
          </tr>
          <tr>
            <td>Kondisi kegagalan dominan</td>
            <td>Response terlambat / bottleneck API</td>
            <td>Event drop saat subscriber tidak aktif</td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}
