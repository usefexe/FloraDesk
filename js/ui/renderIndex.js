
import { getPlants } from "../data/getPlants.js";
import { addPlant } from "../event/addPlant.js";
import { searchFilterEvent } from "../event/search-filter.js";
import { searchMetionEvnet } from "../event/searchMetio.js";
import { selectVille } from "../event/selectVille.js";
import { paginationEvent } from "../utils/pagination.js";
import { firstRenderWeather } from "./firstRenderWeather.js";
import { renderPlantsGrille } from "./renderPlantsGrille.js";
import { renderStatisque } from "./renderStatistique.js";
import { suprimerModierPlant } from "../event/mdofierSuprimerpalnt.js";
import { exportCsvEvent } from "../data/exportCsvevent.js";

export async function renderIndex(){
    const plants= await getPlants()
  
   
    renderStatisque(plants)
    renderPlantsGrille(plants)
    paginationEvent()
    searchFilterEvent()
    addPlant()
    searchMetionEvnet()
    firstRenderWeather()
    selectVille()
    suprimerModierPlant()
    exportCsvEvent()
    
}