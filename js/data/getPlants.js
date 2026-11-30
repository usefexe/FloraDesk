


export async  function getPlants(id=''){
     try{
      const data =await axios.get(`http://localhost:3000/plants/${id}`)
      return data.data
     }catch( erreur){
      console.log(erreur)
      return undefined
     }
}