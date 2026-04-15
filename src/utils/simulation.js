export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export const nowTime = () =>
  new Date().toLocaleTimeString('id-ID', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

export const createId = () => crypto.randomUUID()

export const averageLatency = (currentAvg, currentCount, newLatency) => {
  const nextCount = currentCount + 1
  return {
    count: nextCount,
    avg: Math.round((currentAvg * currentCount + newLatency) / nextCount),
  }
}
