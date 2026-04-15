export function ActionButtons({
  runRequestResponse,
  runPublishSubscribe,
  triggerBurst,
  resetSimulation,
}) {
  return (
    <section className="actions">
      <button type="button" onClick={() => runRequestResponse()}>
        Kirim Request-Response
      </button>
      <button type="button" onClick={() => runPublishSubscribe()}>
        Kirim Publish-Subscribe
      </button>
      <button type="button" onClick={triggerBurst}>
        Jalankan Burst Komparasi
      </button>
      <button type="button" className="secondary" onClick={resetSimulation}>
        Reset Simulasi
      </button>
    </section>
  )
}
