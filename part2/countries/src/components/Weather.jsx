import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const describe = (code) => {
  if (code === 0) return '☀️ clear sky'
  if (code <= 3) return '⛅ partly cloudy'
  if (code <= 48) return '🌫️ fog'
  if (code <= 67) return '🌧️ rain'
  if (code <= 77) return '❄️ snow'
  if (code <= 82) return '🌦️ showers'
  return '⛈️ thunderstorm'
}

const Weather = ({ capital, latlng }) => {
  const [current, setCurrent] = useState(null)

  useEffect(() => {
    if (!latlng) return
    weatherService.getCurrent(latlng).then(setCurrent).catch(() => setCurrent(null))
  }, [latlng])

  if (!current) return null

  return (
    <div>
      <h3>Weather in {capital}</h3>
      <div>temperature {current.temperature_2m} Celsius</div>
      <div>{describe(current.weather_code)}</div>
      <div>wind {(current.wind_speed_10m / 3.6).toFixed(1)} m/s</div>
    </div>
  )
}

export default Weather
