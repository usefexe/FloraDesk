import { getVilleCordone } from "../data/getVilleCordone.js";
import { getVilleMeto } from "../data/getVilleMeteo.js";
import { renderLoadingWeather } from "./weather/renderLoadingWeather.js";
import { renderMeteoError } from "./weather/renderMetoerror.js";
import { renderWeather } from "./weather/renderWeather.js";


export async function searchVilleWeather(ville){
     renderLoadingWeather()
      const cordone =  await getVilleCordone(ville)
      if(cordone.results){
       const longitude = cordone.results[0].longitude
       const latitude = cordone.results[0].latitude
       const meteo = await getVilleMeto(longitude,latitude)
       if(meteo?.error){
        renderMeteoError({text:'erreur au cours de chargement', raison:meteo.error})
       }else{
         
         renderWeather(meteo.current,ville,meteo.daily.uv_index_max[0])
         localStorage.setItem('ville',JSON.stringify(ville))
       }
      }else{
       renderMeteoError({text:'Ville introuvable', raison:'Vérifiez l’orthographe ou recherchez une autre commune.'})
      }
}