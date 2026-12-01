import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"

export function savePlants(plant){
 const olderplants= JSON.parse(localStorage.getItem('plants'))
 olderplants.push(plant)
 localStorage.setItem('plants',JSON.stringify(olderplants))
 console.log(plant)
 console.log(olderplants)
 renderPlantsGrille()
}