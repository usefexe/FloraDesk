
export function espeseCount(plants){
  let pl =[]
  let count = 0
  console.log(plants)
  plants.forEach(el => {
   if(el.quantity>0&&!pl.includes(el.scientificName)){
    count ++
    pl.push(el.scientificName)
   }
   
  });
  return count
}

export function quantityTotal(plans){
  return plans.reduce((acc, current)=>{
  return acc+current.quantity
 },0)

}

export function valueStock(plants){
    return  plants.reduce((acc, current)=>{
  return acc+current.quantity*current.price
 },0)
 
}

export function crtitiquePlants(plants){
    return  plants.filter((el)=>{
      return el.quantity<=5
    }).length
}