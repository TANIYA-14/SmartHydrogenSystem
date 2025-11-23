function weatherSeverity(weather) {
  const w = (weather?.condition || '').toLowerCase()
  if (w.includes('storm')) return 0.8
  if (w.includes('snow')) return 0.7
  if (w.includes('rain')) return 0.5
  if (w.includes('wind')) return 0.4
  return 0.2
}

function computeRisk({ distanceKm, weather, trafficLevel }) {
  const distNorm = Math.min(1, distanceKm / 1000)
  const weatherNorm = weatherSeverity(weather)
  const trafficNorm = trafficLevel === 'high' ? 0.8 : trafficLevel === 'medium' ? 0.5 : 0.2
  const risk = distNorm * 50 + weatherNorm * 30 + trafficNorm * 20
  return risk
}

module.exports = { computeRisk }