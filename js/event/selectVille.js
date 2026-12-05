
const metiosearch = document.getElementById('meteo-search')
const meteocity = document.getElementById('meteo-city')
export function selectVille(){
   meteocity.addEventListener('change',(e)=>{
  metiosearch.value= e.target.value
   })
}