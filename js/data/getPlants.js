export async function getPlants(id = '') {

    const plants = localStorage.getItem('plants')

    if (plants === null || plants === 'undefined') {

        try {
            const data = await axios.get(
                `http://localhost:3000/plants/${id}`
            )
            return data.data
      
        } catch (erreur) {
            console.log(erreur)
            return undefined
        }

    } else {
    
        return JSON.parse(plants)

    }
}