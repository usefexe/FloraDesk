import { getVilleCordone } from "../data/getVilleCordone.js";
import { getVilleMeto } from "../event/getVilleMeteo.js";
import { renderMeteoError } from "./renderMetoerror.js";


export async function searchVilleWeather(ville){

      const cordone =  await getVilleCordone(ville)
      if(cordone.results){
       const longitude = cordone.results[0].longitude
       const latitude = cordone.results[0].latitude
       const meteo = await getVilleMeto(longitude,latitude)
       if(meteo?.error){
        renderMeteoError({text:'erreur au cours de chargement', raison:meteo.error.message})
       }else{
         console.log(meteo.message)
       }
      }else{
       renderMeteoError({text:'Ville introuvable', raison:'Vérifiez l’orthographe ou recherchez une autre commune.'})
      }
}