export async function getVilleMeto(lng,ltt){
 try{
    const data =await axios.get(`https://api.open-meteo.com/v1/forecast?latiude=${ltt}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&timezone=auto`)
    return data.data
 }catch(err){
  return err

 }

}