import { useMemo } from 'react'
import './App.css'
import { ActionButtons } from './components/ActionButtons'
import { ComparisonTable } from './components/ComparisonTable'
import { ControlPanel } from './components/ControlPanel'
import { SimulationCard } from './components/SimulationCard'
import { SubscriberPanel } from './components/SubscriberPanel'
import { PS_NODE_POSITIONS, RR_NODE_POSITIONS } from './constants/simulation'
import { useSimulationEngine } from './hooks/useSimulationEngine'

function App() {
  const simulation = useSimulationEngine()

  const rrMetricItems = useMemo(
    () => [
      { label: 'Total request', value: simulation.rrMetrics.totalRequests },
      { label: 'Response diterima', value: simulation.rrMetrics.deliveredResponses },
      { label: 'Success rate', value: `${simulation.rrSuccessRate}%` },
      { label: 'Cache hit', value: simulation.rrMetrics.cacheHits },
      { label: 'Rata-rata latensi', value: `${simulation.rrMetrics.avgLatencyMs} ms` },
      { label: 'Throughput', value: `${simulation.rrThroughput} msg/s` },
    ],
    [simulation.rrMetrics, simulation.rrSuccessRate, simulation.rrThroughput],
  )

  const psMetricItems = useMemo(
    () => [
      { label: 'Total event dipublish', value: simulation.psMetrics.publishedEvents },
      { label: 'Total event terkirim', value: simulation.psMetrics.deliveredEvents },
      { label: 'Drop event', value: simulation.psMetrics.droppedEvents },
      { label: 'Fan-out rata-rata', value: `${simulation.psFanOut} subscriber/event` },
      { label: 'Rata-rata latensi', value: `${simulation.psMetrics.avgLatencyMs} ms` },
      { label: 'Throughput', value: `${simulation.psThroughput} msg/s` },
    ],
    [simulation.psFanOut, simulation.psMetrics, simulation.psThroughput],
  )

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Simulasi Interaktif Model Komunikasi Sistem Terdistribusi</h1>
        <p>
          Bandingkan perilaku <strong>Request-Response</strong> dan{' '}
          <strong>Publish-Subscribe</strong> pada skenario e-commerce event pipeline.
        </p>
      </header>

      <ControlPanel
        payload={simulation.payload}
        setPayload={simulation.setPayload}
        topic={simulation.topic}
        setTopic={simulation.setTopic}
        networkDelay={simulation.networkDelay}
        setNetworkDelay={simulation.setNetworkDelay}
        burstCount={simulation.burstCount}
        setBurstCount={simulation.setBurstCount}
      />

      <SubscriberPanel
        activeSubscribers={simulation.activeSubscribers}
        setActiveSubscribers={simulation.setActiveSubscribers}
      />

      <ActionButtons
        runRequestResponse={simulation.runRequestResponse}
        runPublishSubscribe={simulation.runPublishSubscribe}
        triggerBurst={simulation.triggerBurst}
        resetSimulation={simulation.resetSimulation}
      />

      <section className="sim-grid">
        <SimulationCard
          title="Model 1 - Request-Response"
          description="Client menunggu respons sinkron dari API. API bisa mengambil data dari cache atau database sebelum membalas."
          positions={RR_NODE_POSITIONS}
          packets={simulation.rrPackets}
          metrics={rrMetricItems}
          logs={simulation.rrLog}
          emptyLogText="Belum ada aktivitas model Request-Response."
        />

        <SimulationCard
          title="Model 2 - Publish-Subscribe"
          description="Publisher mengirim event ke broker. Broker melakukan fan-out ke seluruh subscriber aktif tanpa menunggu subscriber lain selesai."
          positions={PS_NODE_POSITIONS}
          packets={simulation.psPackets}
          metrics={psMetricItems}
          logs={simulation.psLog}
          emptyLogText="Belum ada aktivitas model Publish-Subscribe."
        />
      </section>

      <ComparisonTable
        rrMetrics={simulation.rrMetrics}
        psMetrics={simulation.psMetrics}
        rrThroughput={simulation.rrThroughput}
        psThroughput={simulation.psThroughput}
      />
    </main>
  )
}

export default App
