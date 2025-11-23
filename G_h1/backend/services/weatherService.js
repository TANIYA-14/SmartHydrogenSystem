const fetch = global.fetch

async function getWeather(lat, lon) {
  const key = process.env.OPENWEATHER_API_KEY
  if (!key) {
    return { mock: true, temp: 28, condition: 'Clear', wind_kph: 10 }
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`
  const res = await fetch(url, { headers: { 'User-Agent': 'SmartHydrogenSystem/1.0' } })
  if (!res.ok) {
    return { mock: true, temp: 28, condition: 'Clear', wind_kph: 10 }
  }
  const data = await res.json()
  return {
    mock: false,
    temp: data?.main?.temp ?? null,
    condition: data?.weather?.[0]?.main ?? 'Unknown',
    wind_kph: data?.wind?.speed ? Math.round(data.wind.speed * 3.6) : null
  }
}

module.exports = { getWeather }