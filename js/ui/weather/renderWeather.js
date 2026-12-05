import { renderAdvice } from "./renderAdvice.js"
import { renderPartic } from "./renderParticipation.js"
import { renderRayonemnt } from "./renderRaynoment.js"
import { renderTempuratue } from "./renderTempuratue.js"
import { renderWind } from "./renderVente.js"

  const meteocontinair= document.getElementById('meteo-cantinaier')
export function renderWeather(weather,ville,rv){
 meteocontinair.innerHTML=''
  const div = document.createElement('div')
  div.classList.add('grid','grid-cols-4','gap-4')
  const tempuresection = renderTempuratue(weather.temperature_2m,ville,weather.weather_code)
  const windSection = renderWind(weather.wind_speed_10m,weather.wind_direction_10m)
  const precipitationSection= renderPartic(weather.precipitation,weather.relative_humidity_2m)
  const rayonmentSection= renderRayonemnt(rv)
  const adviceSection= renderAdvice(weather)
  div.append(tempuresection,windSection,precipitationSection,rayonmentSection,adviceSection)
  meteocontinair.appendChild(div)
}