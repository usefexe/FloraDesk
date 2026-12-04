
import { listenConfirmAnnuler } from "./confirmeAnullerDlt.js"
import { renderDelete } from "../ui/renderDelete.js"

const plantgrid = document.getElementById('plant-grid')

export function suprimerModierPlant() {
    plantgrid.addEventListener('click', (e) => {
        const dltbtn = e.target.closest('[data-action="delete"]')
        if (!dltbtn) return

        const id = dltbtn.dataset.id
        const plants = JSON.parse(localStorage.getItem('plants'))
        const plant = plants.find(p => String(p.id )=== String(id))
         console.log(id)
        renderDelete(plant)          
        listenConfirmAnnuler(id)     
    })
}