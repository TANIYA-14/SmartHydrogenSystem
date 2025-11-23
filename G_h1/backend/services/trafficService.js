function predictTraffic({ distanceKm, durationHrs }) {
  const hour = new Date().getHours()
  const base = hour >= 8 && hour <= 20 ? 0.6 : 0.3
  const lengthFactor = Math.min(1, distanceKm / 500)
  const timeFactor = Math.min(1, durationHrs / 10)
  const score = base * 0.5 + lengthFactor * 0.3 + timeFactor * 0.2
  let level = 'low'
  let factor = 10
  if (score > 0.65) { level = 'high'; factor = 60 }
  else if (score > 0.4) { level = 'medium'; factor = 30 }
  return { level, factor, score }
}

module.exports = { predictTraffic }