
import { searchFilter } from "../state/search-filter.js"
import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"
export function searchFilterEvent(){
 const searchInp = document.getElementById('search-plants')
searchInp.addEventListener('input',()=>{
    searchFilter.searchValue=searchInp.value.trim().toLowerCase()
    renderPlantsGrille()
})

}