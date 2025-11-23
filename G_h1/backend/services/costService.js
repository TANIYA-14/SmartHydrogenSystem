function computeCost({ distanceKm, trafficFactor }) {
  const base = distanceKm * 4.5
  const traffic = trafficFactor * 1.2
  return base + traffic
}

module.exports = { computeCost }