const fetch = global.fetch

const NOMINATIM = 'https://nominatim.openstreetmap.org/search'
const OSRM = 'https://router.project-osrm.org/route/v1/driving'

async function geocodeCity(city) {
  const url = `${NOMINATIM}?q=${encodeURIComponent(city)}&format=json&limit=1`
  const res = await fetch(url, { headers: { 'User-Agent': 'SmartHydrogenSystem/1.0' } })
  if (!res.ok) return null
  const data = await res.json()
  if (!data?.[0]) return null
  return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), display: data[0].display_name }
}

async function getRoute(src, dst) {
  const url = `${OSRM}/${src.lon},${src.lat};${dst.lon},${dst.lat}?overview=full&geometries=geojson`
  const res = await fetch(url, { headers: { 'User-Agent': 'SmartHydrogenSystem/1.0' } })
  if (!res.ok) return null
  const data = await res.json()
  const route = data?.routes?.[0]
  if (!route) return null
  const coords = route.geometry?.coordinates || []
  const polyline = coords.map(([lon, lat]) => [lat, lon])
  return { distance: route.distance, duration: route.duration, polyline }
}

module.exports = { geocodeCity, getRoute }