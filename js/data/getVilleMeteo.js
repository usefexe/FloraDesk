export async function getVilleMeto(lng,ltt){
 try{
    const data =await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${ltt}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_direction_10m,is_day&daily=uv_index_max,temperature_2m_min,temperature_2m_max,precipitation_probability_max,precipitation_sum&timezone=auto`)
    return data.data
 }catch(err){
  return {error:err.message}

 }

}