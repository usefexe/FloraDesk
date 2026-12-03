import { renderTempuratue } from "./renderTempuratue.js"
import { renderWind } from "./renderVente.js"

  const meteocontinair= document.getElementById('meteo-cantinaier')
export function renderWeather(weather,ville){
 meteocontinair.innerHTML=''
  const div = document.createElement('div')
  div.classList.add('grid','grid-cols-1','lg:grid-cols-12','gap-4')
  const tempuresection = renderTempuratue(weather.temperature_2m,ville,weather.weather_code)
  const windSection = renderWind(weather.wind_speed_10m,weather.wind_direction_10m)
  div.append(tempuresection,windSection)
  meteocontinair.appendChild(div)
}