

export function createPlant(){

const inputs = {
    name: document.getElementById('plant-name'),
    scientificName: document.getElementById('plant-scientific-name'),
    category: document.getElementById('plant-category'),
    exposition: document.getElementById('plant-exposure'),
    watering: document.getElementById('plant-watering'),
    quantity: document.getElementById('plant-qty'),
    price: document.getElementById('plant-price'),
    image: document.getElementById('plant-image')
};


return  {
    id: `plt-${Date.now()}`,
    name: inputs.name.value.trim(),
    scientificName: inputs.scientificName.value.trim(),
    category: inputs.category.value,
    exposition: inputs.exposition.value,
    watering: inputs.watering.value,
    quantity: parseInt(inputs.quantity.value, 10),
    price: parseFloat(inputs.price.value),
    image: inputs.image.value.trim() || "https://via.placeholder.com/600?text=Plante" // Image par défaut ila kant khawya
};


}