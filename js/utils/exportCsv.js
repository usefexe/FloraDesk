export function exportCsv(){
 const plants = JSON.parse(localStorage.getItem('plants'))||[]
      const headers = "ID,Name,Scientific Name,Category,Exposure,Quantity,Price"
    const rows = plants.map((plant) => {
        return `${plant.id},${plant.name},${plant.scientificName},${plant.category},${plant.exposition},${plant.quantity},${plant.price}`
    })
    const csvContent = headers + "\n" + rows.join("\n")
    // rensforme a une object qui represnte text file au browser
    const blob = new Blob([csvContent], {type: "text/plain"})
    // creer lien temporaire pour acceder au blob file
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'plants.csv'
    link.click()
    
}

