
import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"
import { ShowMsg } from "../ui/ShowMessage.js"
import { validateForm } from "../ui/validateForm.js"
import { createPlant } from "../utils/createplant.js"
import { createUpdatedPlant } from "../utils/createUpdatedPlant.js"
import { savePlants } from "../utils/savePlants.js"
import { updateplant } from "../utils/updatePlant.js"


export  function saveForm(form){

 const submitbtn= document.getElementById('submit-plant-btn')
 const idedite= submitbtn.dataset.id
 form.addEventListener('submit',(e)=>{
  e.preventDefault()
  const valide = validateForm()
  if(valide){
  

   if(idedite===''){
    const plant = createPlant()
    savePlants(plant)
   }else{
    const newplnt=createUpdatedPlant()
       updateplant(idedite,newplnt)
   }
 
  form.parentElement.parentElement.remove()
  ShowMsg(`plante ${submitbtn.textContent}`, 'le plant mantenant est disponible dans le catalogue')
  renderPlantsGrille()
  }
 })
}