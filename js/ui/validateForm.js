import {  valideName, ValideNumber, valideSelect } from "../utils/validation.js";


export function validateForm(){
// Error messages
const errors = {
    name: document.getElementById('error-name'),
    scientificName: document.getElementById('error-scientific-name'),
    category: document.getElementById('error-category'),
    exposure: document.getElementById('error-exposure'),
    watering: document.getElementById('error-watering'),
    qty: document.getElementById('error-qty'),
    price: document.getElementById('error-price'),
   
    
}
const inputs = {
    name: document.getElementById('plant-name'),
    scientificName: document.getElementById('plant-scientific-name'),
    category: document.getElementById('plant-category'),
    exposure: document.getElementById('plant-exposure'),
    watering: document.getElementById('plant-watering'),
    qty: document.getElementById('plant-qty'),
    price: document.getElementById('plant-price'),
    image: document.getElementById('plant-image')
};
const validations = {
    name: valideName(inputs.name.value),
    scientificName: valideName(inputs.scientificName.value),
    exposure: valideSelect(inputs.exposure.value),
    category: valideSelect(inputs.category.value),
    watering: valideSelect(inputs.watering.value),
    qty: ValideNumber(inputs.qty.value),
    price: ValideNumber(inputs.price.value)
};
let validat = true
 Object.keys(validations).forEach((el)=>{
  if(!validations[el]){
  errors[el].classList.remove('hidden')
  validat = false
  }
 })
 if(validat){
   Object.keys(errors).forEach((el)=>{
  errors[el].classList.add('hidden')

   })

   return validat
 }







}