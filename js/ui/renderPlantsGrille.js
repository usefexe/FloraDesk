

import { updatePagination } from "../utils/pagination.js";
import { renderplntCard } from "./renderPlntCard.js";
import { pagination } from "../state/pagination.js";
import { searchFilter } from "../state/search-filter.js";
import { sortPlants } from "../utils/plantsSort.js";


const plantgrid= document.getElementById('plant-grid')
const plantCount = document.getElementById('plant-counts')

export function renderPlantsGrille(){
       
      const pl= JSON.parse(localStorage.getItem('plants')) 
     const  plants=pl.filter((el)=>{
        const qte= el.quantity>0
        const search = el.name.toLowerCase().includes(searchFilter.searchValue)||el.scientificName.toLowerCase().includes(searchFilter.searchValue)
        const filterBycat= searchFilter.filterBycategory==='all'||searchFilter.filterBycategory===el.category
        return qte && search && filterBycat
})
sortPlants(plants,searchFilter.filterBySort)
       updatePagination(plants) 
       plantgrid.innerHTML=''
        plants.slice(pagination.curentPage-1,pagination.curentPage+5).forEach(ele=> {
         const card = renderplntCard(ele)
         plantgrid.appendChild(card)
        });
        plantCount.textContent=plants.length


}