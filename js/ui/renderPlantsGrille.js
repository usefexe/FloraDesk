

import { updatePagination } from "../utils/pagination.js";
import { renderplntCard } from "./renderPlntCard.js";
import { pagination } from "../state/pagination.js";
import { searchFilter } from "../state/search-filter.js";
import { sortPlants } from "../utils/plantsSort.js";
import { renderEmpthyState } from "./renderEmpthyState.js";


const plantgrid= document.getElementById('plant-grid')
const plantCount = document.getElementById('plant-counts')

export function renderPlantsGrille(plant){
       
      const pl= JSON.parse(localStorage.getItem('plants')) ||    plant 
       localStorage.setItem('plants',JSON.stringify(pl))     
     const  plants=pl.filter((el)=>{
        const qte= el.quantity>0
        const search = el.name.toLowerCase().includes(searchFilter.searchValue)||el.scientificName.toLowerCase().includes(searchFilter.searchValue)
        const filterBycat= searchFilter.filterBycategory==='all'||searchFilter.filterBycategory===el.category
        return qte && search && filterBycat
})
sortPlants(plants,searchFilter.filterBySort)
       updatePagination(plants) 
       plantgrid.innerHTML=''
        const start = (pagination.curentPage - 1) * 6
        if(plants.length>0){
      plants.slice(start, start + 6).forEach(ele => {
         const card = renderplntCard(ele)
         plantgrid.appendChild(card)
        });}else{
          const empthy=renderEmpthyState()
          plantgrid.innerHTML=empthy
        }
        plantCount.textContent=plants.length
      
   
}