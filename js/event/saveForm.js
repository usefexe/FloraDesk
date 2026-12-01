import { validateForm } from "../ui/validateForm.js"


export  function saveForm(buuton){
 buuton.addEventListener('submit',(e)=>{
  e.preventDefault()
  const valide = validateForm()
  if(valide){
   console.log(ok)
  }else{
   console.log('not ok')
  }
 })
}