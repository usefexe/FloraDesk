import { renderTempuratue } from "./renderTempuratue.js"

  const meteocontinair= document.getElementById('meteo-cantinaier')
export function renderWeather(weather,ville){
 meteocontinair.innerHTML=''
  const div = document.createElement('div')
  const tempuresection = renderTempuratue(weather.temperature_2m,ville,weather.weather_code)
  div.append(tempuresection)
  meteocontinair.appendChild(div)
}