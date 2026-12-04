import { renderModal } from "../ui/renderModal.js"
import { saveForm } from "./saveForm.js"
export function addPlant(){
    const addButton = document.getElementById('add-Plants')
    addButton.addEventListener('click',()=>{
       renderModal(false)
       const form = document.getElementById('add-plant-form')
       saveForm(form)
    })

}