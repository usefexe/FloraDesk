
import { deletePlant } from "../utils/deletePlant.js"
import { ShowMsg } from "../ui/ShowMessage.js"
import { closeDelete } from "../ui/renderDelete.js"

export function listenConfirmAnnuler(id) {
    const overlay = document.getElementById('confirm-delete-overlay')
    const cancelBtn = overlay.querySelector('#cancel-delete-btn')
    const confirmBtn = overlay.querySelector('#confirm-delete-btn')

    
    cancelBtn.addEventListener('click', closeDelete)

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeDelete()
    })

   
    confirmBtn.addEventListener('click', () => {
        deletePlant(id)
        closeDelete()
        ShowMsg('Plante supprimée', 'La plante a été retirée du catalogue')
    })
}