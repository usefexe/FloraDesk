import { getPlants } from "../data/getPlants.js";
import { renderStatisque } from "./renderStatistique.js";


export async function renderIndex(){
    const plants= await getPlants()
    renderStatisque(plants)
}