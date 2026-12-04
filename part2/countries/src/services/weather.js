import axios from 'axios'

// Open-Meteo: gratis, tanpa kunci API (pengganti OpenWeather di soal)
const baseUrl = 'https://api.open-meteo.com/v1/forecast'

const getCurrent = ([lat, lon]) =>
  axios
    .get(baseUrl, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,wind_speed_10m,weather_code'
      }
    })
    .then(r => r.data.current)

export default { getCurrent }
