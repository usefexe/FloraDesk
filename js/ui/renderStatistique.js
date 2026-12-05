import { crtitiquePlants, espeseCount, quantityTotal, valueStock } from "../utils/plantsStatistiQue.js";
const espeseCoount = document.getElementById('espeseCount')
const qantiteTotal = document.getElementById('qantiteTotal')
const piceTotal = document.getElementById('piceTotal')
const critiquePlant= document.getElementById('critique-stock')
export function renderStatisque(plants){
 const espConut= espeseCount(plants)
 const QteTotal= quantityTotal(plants)
 const ValStock= valueStock(plants)
 const critiqueplnt = crtitiquePlants(plants)
 espeseCoount.textContent=espConut
 qantiteTotal.textContent= QteTotal
 piceTotal.textContent = ValStock
 critiquePlant.textContent=critiqueplnt
}