const { geocodeCity, getRoute } = require('../services/mapService')
const { getWeather } = require('../services/weatherService')
const { predictTraffic } = require('../services/trafficService')
const { computeRisk } = require('../services/riskService')
const { computeCost } = require('../services/costService')
const { logTransport } = require('../config/db')

function round(n, d = 2) {
  return Math.round(n * Math.pow(10, d)) / Math.pow(10, d)
}

exports.calculateRoute = async (req, res) => {
  try {
    const { source, destination } = req.body || {}
    if (!source || !destination) {
      return res.status(400).json({ error: 'source and destination are required' })
    }

    const src = await geocodeCity(source)
    const dst = await geocodeCity(destination)
    if (!src || !dst) {
      return res.status(404).json({ error: 'Unable to geocode source or destination' })
    }

    const route = await getRoute(src, dst)
    if (!route) {
      return res.status(502).json({ error: 'Unable to fetch route from OSRM' })
    }

    const distanceKm = route.distance / 1000
    const durationHrs = route.duration / 3600

    const weather = await getWeather(dst.lat, dst.lon)
    const traffic = await predictTraffic({ distanceKm, durationHrs, src, dst })
    const risk = computeRisk({ distanceKm, weather, trafficLevel: traffic.level })
    const estimatedCost = computeCost({ distanceKm, trafficFactor: traffic.factor })

    try {
      await logTransport({
        source,
        destination,
        distance: round(distanceKm, 2),
        cost: round(estimatedCost, 2),
        time: round(durationHrs, 2)
      })
    } catch (e) {
      console.warn('Log insert failed:', e?.message)
    }

    return res.json({
      distance: round(distanceKm, 2),
      duration: round(durationHrs, 2),
      polyline: route.polyline,
      weather,
      traffic_level: traffic.level,
      risk_score: Math.max(0, Math.min(100, Math.round(risk))),
      estimated_cost: round(estimatedCost, 2)
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}