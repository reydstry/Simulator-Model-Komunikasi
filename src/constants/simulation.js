export const RR_NODE_POSITIONS = {
  client: { x: 70, y: 125 },
  api: { x: 255, y: 75 },
  database: { x: 255, y: 175 },
  cache: { x: 440, y: 125 },
}

export const PS_NODE_POSITIONS = {
  publisher: { x: 70, y: 125 },
  broker: { x: 255, y: 125 },
  analytics: { x: 440, y: 65 },
  inventory: { x: 440, y: 125 },
  notification: { x: 440, y: 185 },
}

export const INITIAL_SUBSCRIBERS = {
  analytics: true,
  inventory: true,
  notification: false,
}

export const INITIAL_RR_METRICS = {
  totalRequests: 0,
  deliveredResponses: 0,
  cacheHits: 0,
  avgLatencyMs: 0,
}

export const INITIAL_PS_METRICS = {
  publishedEvents: 0,
  deliveredEvents: 0,
  droppedEvents: 0,
  avgLatencyMs: 0,
}
