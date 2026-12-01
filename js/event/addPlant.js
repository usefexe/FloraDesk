import { renderModal } from "../ui/renderModal.js"

export function addPlant(){
    const addButton = document.getElementById('add-Plants')
    addButton.addEventListener('click',()=>{
     renderModal(false)
    })

}