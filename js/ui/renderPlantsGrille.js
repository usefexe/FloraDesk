

import { updatePagination } from "../utils/pagination.js";
import { renderplntCard } from "./renderPlntCard.js";
import { pagination } from "../state/pagination.js";

const plantgrid= document.getElementById('plant-grid')
const plantCount = document.getElementById('plant-counts')
export function renderPlantsGrille(){
       
      const pl= JSON.parse(localStorage.getItem('plants')) 
     const  plants=pl.filter((el)=>el.quantity>0)
       updatePagination(plants) 
       plantgrid.innerHTML=''
        plants.slice(pagination.curentPage-1,pagination.curentPage+5).forEach(ele=> {
         const card = renderplntCard(ele)
         plantgrid.appendChild(card)
        });
        plantCount.textContent=plants.length
}