

import { pagination } from "../state/pagination.js"
import { searchFilter } from "../state/search-filter.js"
import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"
export function searchFilterEvent(){
 const searchInp = document.getElementById('search-plants')
 const filtercat= document.getElementById('filter-category')
 const sortPlant = document.getElementById('sort-plants')
searchInp.addEventListener('input',()=>{
    searchFilter.searchValue=searchInp.value.trim().toLowerCase()
    pagination.curentPage=1 
    renderPlantsGrille()
})


filtercat.addEventListener('change',(e)=>{
  searchFilter.filterBycategory =e.target.value
     pagination.curentPage=1 
    renderPlantsGrille()
})


sortPlant.addEventListener('change',(e)=>{
   searchFilter.filterBySort=e.target.value
   renderPlantsGrille()
})




}