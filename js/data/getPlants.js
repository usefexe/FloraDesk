export async function getPlants(id = '') {

    const plants = JSON.parse(localStorage.getItem('plants'))||[]

    if (plants.length===0) {

        try {
            const data = await axios.get(
                `http://localhost:3000/plants/${id}`
            )
            
            return data.data
      
        } catch (erreur) {
            
            return undefined
        }

    } else {
    
        return plants

    }
}