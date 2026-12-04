
export function updateplant(id, plant) {
  const plants = JSON.parse(localStorage.getItem('plants')) || [];

  const updatedPlants = plants.map((el) =>
    el.id === id ? { ...el, ...plant } : el
  );

  localStorage.setItem('plants', JSON.stringify(updatedPlants));
  console.log('update')
 
}