 


 export async function getVilleCordone(ville){
    try{
     const data =await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`)
     return data.data
    }catch(error){
     return undefined
    }
 }