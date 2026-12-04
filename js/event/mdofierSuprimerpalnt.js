
import { listenConfirmAnnuler } from "./confirmeAnullerDlt.js"
import { renderDelete } from "../ui/renderDelete.js"
import { renderModal } from "../ui/renderModal.js"
import { saveForm } from "./saveForm.js"
const plantgrid = document.getElementById('plant-grid')

export function suprimerModierPlant() {
    plantgrid.addEventListener('click', (e) => {
        const dltbtn = e.target.closest('[data-action="delete"]')
           const editbtn = e.target.closest('[data-action="modifier"]')
        if (!dltbtn && !editbtn) return

       if(dltbtn){ const id = dltbtn.dataset.id
        const plants = JSON.parse(localStorage.getItem('plants'))
        const plant = plants.find(p => String(p.id )=== String(id))
        renderDelete(plant)          
        listenConfirmAnnuler(id) } 

        else if (editbtn){
         const id = editbtn.dataset.id
        const plants = JSON.parse(localStorage.getItem('plants'))
        const plant = plants.find(p => p.id === id)
        renderModal(plant)
        saveForm(document.getElementById('add-plant-form')) 
        } 
        else return
    })

    
}