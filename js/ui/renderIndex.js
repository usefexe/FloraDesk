
import { getPlants } from "../data/getPlants.js";
import { addPlant } from "../event/addPlant.js";
import { saveForm } from "../event/saveForm.js";
import { searchFilterEvent } from "../event/search-filter.js";
import { paginationEvent } from "../utils/pagination.js";
import { renderPlantsGrille } from "./renderPlantsGrille.js";
import { renderStatisque } from "./renderStatistique.js";


export async function renderIndex(){
    const plants= await getPlants()
    localStorage.setItem('plants',JSON.stringify(plants))
    renderStatisque(plants)
    renderPlantsGrille()
    paginationEvent()
    searchFilterEvent()
    addPlant()
   
}