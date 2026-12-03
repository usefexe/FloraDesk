import { searchVilleWeather } from "./searchVilleWeather.js"
const metiosearch = document.getElementById('meteo-search')



export function firstRenderWeather(){
 if(localStorage.getItem('ville')){
  let ville = JSON.parse(localStorage.getItem('ville'))
  searchVilleWeather(ville)
  metiosearch.value=ville
 }

}