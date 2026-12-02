
import { ShowMsg } from "../ui/ShowMessage.js"
import { validateForm } from "../ui/validateForm.js"
import { createPlant } from "../utils/createplant.js"
import { savePlants } from "../utils/savePlants.js"


export  function saveForm(form){
 form.addEventListener('submit',(e)=>{
  e.preventDefault()
  const valide = validateForm()
  if(valide){
  const plant = createPlant()
  savePlants(plant)
  form.parentElement.parentElement.remove()
  ShowMsg('plante ajouter', 'le plant mantenant est disponible dans le catalogue')
  }
 })
}