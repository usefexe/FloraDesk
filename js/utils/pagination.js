import { pagination } from "../state/pagination.js"
import { renderPlantsGrille } from "../ui/renderPlantsGrille.js"
const prevRepo = document.getElementById('prev-page')
const nextRepo= document.getElementById('next-page')
const totalRepoPages = document.getElementById('total-pages')
const currentRepoPage = document.getElementById('current-page')

function checkButton(){
   nextRepo.disabled=pagination.curentPage>=pagination.totalPage
         
    
     prevRepo.disabled=pagination.curentPage<=1
       
    
}


export function updatePagination(plants){
    pagination.totalPage=Math.ceil(plants.length/6)
  
    totalRepoPages.textContent= pagination.totalPage
    currentRepoPage.textContent=pagination.curentPage
    checkButton() 
   
}

export function paginationEvent(){
    
prevRepo.addEventListener('click',()=>{
       pagination.curentPage--
     renderPlantsGrille()
})



nextRepo.addEventListener('click',()=>{
       pagination.curentPage++
       renderPlantsGrille()
})

}
