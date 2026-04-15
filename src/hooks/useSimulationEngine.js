import { useEffect, useMemo, useRef, useState } from 'react'
import {
  INITIAL_PS_METRICS,
  INITIAL_RR_METRICS,
  INITIAL_SUBSCRIBERS,
  PS_NODE_POSITIONS,
  RR_NODE_POSITIONS,
} from '../constants/simulation'
import { averageLatency, clamp, createId, nowTime } from '../utils/simulation'

export function useSimulationEngine() {
  const [payload, setPayload] = useState('Pesanan #A-1942')
  const [topic, setTopic] = useState('order.created')
  const [networkDelay, setNetworkDelay] = useState(700)
  const [burstCount, setBurstCount] = useState(4)
  const [activeSubscribers, setActiveSubscribers] = useState(INITIAL_SUBSCRIBERS)

  const [rrPackets, setRrPackets] = useState([])
  const [rrLog, setRrLog] = useState([])
  const [rrMetrics, setRrMetrics] = useState(INITIAL_RR_METRICS)

  const [psPackets, setPsPackets] = useState([])
  const [psLog, setPsLog] = useState([])
  const [psMetrics, setPsMetrics] = useState(INITIAL_PS_METRICS)

  const rrStartTimeRef = useRef(0)
  const psStartTimeRef = useRef(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(1)

  useEffect(() => {
    const now = performance.now()
    rrStartTimeRef.current = now
    psStartTimeRef.current = now

    const timer = window.setInterval(() => {
      const rrSeconds = (performance.now() - rrStartTimeRef.current) / 1000
      const psSeconds = (performance.now() - psStartTimeRef.current) / 1000
      setElapsedSeconds(Math.max(rrSeconds, psSeconds, 1))
    }, 400)

    return () => window.clearInterval(timer)
  }, [])

  const appendRrLog = (message) => {
    setRrLog((prev) => [{ id: createId(), time: nowTime(), message }, ...prev].slice(0, 30))
  }

  const appendPsLog = (message) => {
    setPsLog((prev) => [{ id: createId(), time: nowTime(), message }, ...prev].slice(0, 30))
  }

  const animatePacket = (setPackets, positions, from, to, label, color, duration, onFinish) => {
    const id = createId()
    const start = positions[from]
    const target = positions[to]

    setPackets((prev) => [
      ...prev,
      {
        id,
        label,
        color,
        x: start.x,
        y: start.y,
        targetX: start.x,
        targetY: start.y,
        duration,
      },
    ])

    window.setTimeout(() => {
      setPackets((prev) =>
        prev.map((packet) =>
          packet.id === id
            ? { ...packet, targetX: target.x, targetY: target.y }
            : packet,
        ),
      )
    }, 30)

    window.setTimeout(() => {
      setPackets((prev) => prev.filter((packet) => packet.id !== id))
      if (onFinish) onFinish()
    }, duration + 80)
  }

  const runRequestResponse = (customPayload = payload) => {
    const trackingId = `RR-${Math.floor(Math.random() * 1000)}`
    const sendTime = Date.now()
    const cacheHit = Math.random() < 0.35

    setRrMetrics((prev) => ({ ...prev, totalRequests: prev.totalRequests + 1 }))
    appendRrLog(`Client kirim request ${trackingId} (${customPayload}).`)

    animatePacket(
      setRrPackets,
      RR_NODE_POSITIONS,
      'client',
      'api',
      `REQ ${trackingId}`,
      '#3b82f6',
      networkDelay,
      () => {
        appendRrLog(`API menerima request ${trackingId} dan melakukan validasi.`)

        if (cacheHit) {
          setRrMetrics((prev) => ({ ...prev, cacheHits: prev.cacheHits + 1 }))
          appendRrLog(`Cache hit untuk ${trackingId}, API menyiapkan respons cepat.`)
          animatePacket(
            setRrPackets,
            RR_NODE_POSITIONS,
            'cache',
            'api',
            `CACHE ${trackingId}`,
            '#22c55e',
            Math.floor(networkDelay * 0.6),
            () => {
              animatePacket(
                setRrPackets,
                RR_NODE_POSITIONS,
                'api',
                'client',
                `RESP ${trackingId}`,
                '#a855f7',
                networkDelay,
                () => {
                  const latency = Date.now() - sendTime
                  appendRrLog(`Client menerima response ${trackingId} (latensi ${latency}ms).`)
                  setRrMetrics((prev) => {
                    const result = averageLatency(
                      prev.avgLatencyMs,
                      prev.deliveredResponses,
                      latency,
                    )
                    return {
                      ...prev,
                      deliveredResponses: result.count,
                      avgLatencyMs: result.avg,
                    }
                  })
                },
              )
            },
          )
          return
        }

        animatePacket(
          setRrPackets,
          RR_NODE_POSITIONS,
          'api',
          'database',
          `SQL ${trackingId}`,
          '#f59e0b',
          Math.floor(networkDelay * 0.9),
          () => {
            appendRrLog(`Database memproses ${trackingId} lalu mengirim hasil ke API.`)
            animatePacket(
              setRrPackets,
              RR_NODE_POSITIONS,
              'database',
              'api',
              `DATA ${trackingId}`,
              '#f97316',
              Math.floor(networkDelay * 0.9),
              () => {
                animatePacket(
                  setRrPackets,
                  RR_NODE_POSITIONS,
                  'api',
                  'client',
                  `RESP ${trackingId}`,
                  '#a855f7',
                  networkDelay,
                  () => {
                    const latency = Date.now() - sendTime
                    appendRrLog(`Client menerima response ${trackingId} (latensi ${latency}ms).`)
                    setRrMetrics((prev) => {
                      const result = averageLatency(
                        prev.avgLatencyMs,
                        prev.deliveredResponses,
                        latency,
                      )
                      return {
                        ...prev,
                        deliveredResponses: result.count,
                        avgLatencyMs: result.avg,
                      }
                    })
                  },
                )
              },
            )
          },
        )
      },
    )
  }

  const runPublishSubscribe = (customPayload = payload) => {
    const eventId = `EV-${Math.floor(Math.random() * 1000)}`
    const sendTime = Date.now()
    const subscribers = Object.entries(activeSubscribers)
      .filter(([, value]) => value)
      .map(([key]) => key)

    setPsMetrics((prev) => ({
      ...prev,
      publishedEvents: prev.publishedEvents + 1,
      droppedEvents: prev.droppedEvents + (subscribers.length === 0 ? 1 : 0),
    }))

    appendPsLog(`Publisher kirim event ${eventId} (${customPayload}) pada topik ${topic}.`)

    animatePacket(
      setPsPackets,
      PS_NODE_POSITIONS,
      'publisher',
      'broker',
      `PUB ${eventId}`,
      '#14b8a6',
      networkDelay,
      () => {
        if (subscribers.length === 0) {
          appendPsLog(`Broker tidak punya subscriber aktif untuk ${topic}. Event drop.`)
          return
        }

        appendPsLog(`Broker menerima ${eventId}, meneruskan ke ${subscribers.length} subscriber.`)

        subscribers.forEach((serviceName, index) => {
          animatePacket(
            setPsPackets,
            PS_NODE_POSITIONS,
            'broker',
            serviceName,
            `EVT ${eventId}`,
            '#0891b2',
            Math.floor(networkDelay * (1 + index * 0.12)),
            () => {
              const latency = Date.now() - sendTime
              appendPsLog(`${serviceName} menerima ${eventId} (latensi ${latency}ms).`)
              setPsMetrics((prev) => {
                const result = averageLatency(
                  prev.avgLatencyMs,
                  prev.deliveredEvents,
                  latency,
                )
                return {
                  ...prev,
                  deliveredEvents: result.count,
                  avgLatencyMs: result.avg,
                }
              })
            },
          )
        })
      },
    )
  }

  const triggerBurst = () => {
    const safeBurst = clamp(burstCount, 1, 10)
    for (let i = 0; i < safeBurst; i += 1) {
      window.setTimeout(() => {
        runRequestResponse(`${payload} [req-${i + 1}]`)
        runPublishSubscribe(`${payload} [evt-${i + 1}]`)
      }, i * 320)
    }
  }

  const resetSimulation = () => {
    setRrPackets([])
    setPsPackets([])
    setRrLog([])
    setPsLog([])
    setRrMetrics(INITIAL_RR_METRICS)
    setPsMetrics(INITIAL_PS_METRICS)
    const now = performance.now()
    rrStartTimeRef.current = now
    psStartTimeRef.current = now
    setElapsedSeconds(1)
  }

  const rrThroughput = useMemo(
    () => (rrMetrics.deliveredResponses / elapsedSeconds).toFixed(2),
    [elapsedSeconds, rrMetrics.deliveredResponses],
  )
  const psThroughput = useMemo(
    () => (psMetrics.deliveredEvents / elapsedSeconds).toFixed(2),
    [elapsedSeconds, psMetrics.deliveredEvents],
  )

  const rrSuccessRate = rrMetrics.totalRequests
    ? ((rrMetrics.deliveredResponses / rrMetrics.totalRequests) * 100).toFixed(1)
    : '0.0'
  const psFanOut = psMetrics.publishedEvents
    ? (psMetrics.deliveredEvents / psMetrics.publishedEvents).toFixed(2)
    : '0.00'

  return {
    payload,
    setPayload,
    topic,
    setTopic,
    networkDelay,
    setNetworkDelay,
    burstCount,
    setBurstCount,
    activeSubscribers,
    setActiveSubscribers,
    rrPackets,
    rrLog,
    rrMetrics,
    psPackets,
    psLog,
    psMetrics,
    rrThroughput,
    psThroughput,
    rrSuccessRate,
    psFanOut,
    runRequestResponse,
    runPublishSubscribe,
    triggerBurst,
    resetSimulation,
  }
}
