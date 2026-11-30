import { renderplntCard } from "./renderPlntCard.js";

const plantgrid= document.getElementById('plant-grid')
export function renderPlantsGrille(plants){
 plantgrid.innerHTML=''
        plants.slice(0,11).forEach(ele=> {
         const card = renderplntCard(ele)
         plantgrid.appendChild(card)
        });
}