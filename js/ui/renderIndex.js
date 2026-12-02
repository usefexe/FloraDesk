
import { getPlants } from "../data/getPlants.js";
import { addPlant } from "../event/addPlant.js";
import { searchFilterEvent } from "../event/search-filter.js";
import { searchMetionEvnet } from "../event/searchMetio.js";
import { paginationEvent } from "../utils/pagination.js";
import { renderPlantsGrille } from "./renderPlantsGrille.js";
import { renderStatisque } from "./renderStatistique.js";


export async function renderIndex(){
    const plants= await getPlants()

   
    renderStatisque(plants)
    renderPlantsGrille()
    paginationEvent()
    searchFilterEvent()
    addPlant()
    searchMetionEvnet()
   
}