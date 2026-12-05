import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"
import { renderStatisque } from "../ui/renderStatistique.js"

export function deletePlant(id) {
    const plants = JSON.parse(localStorage.getItem('plants')) || []
    const rest = plants.filter(p => p.id !== id)

    localStorage.setItem('plants', JSON.stringify(rest))

    renderStatisque(rest)
    renderPlantsGrille()
}