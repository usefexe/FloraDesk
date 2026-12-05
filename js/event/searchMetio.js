import { searchVilleWeather } from "../ui/searchVilleWeather.js"

const meteobtn= document.getElementById('meteo-btn')
const metiosearch = document.getElementById('meteo-search')
const meteocity = document.getElementById('meteo-city')



export function searchMetionEvnet(){
 meteobtn.addEventListener('click',()=>{
 let ville 
    const srch= metiosearch.value.trim()
    const slct = meteocity.value

    const isnotEmpthy = srch!==''||slct!==''
    if(isnotEmpthy){
     srch!==''?ville = srch: ville=slct
      metiosearch.style.borderColor= '#d4d9d0'
       searchVilleWeather(ville)

    }else{
    
     metiosearch.style.borderColor= 'red'
    
    }

})
}