import { espeseCount, quantityTotal, valueStock } from "../utils/plantsStatistiQue.js";
const espeseCoount = document.getElementById('espeseCount')
const qantiteTotal = document.getElementById('qantiteTotal')
const piceTotal = document.getElementById('piceTotal')

export function renderStatisque(plants){
 const espConut= espeseCount(plants)
 const QteTotal= quantityTotal(plants)
 const ValStock= valueStock(plants)
 espeseCoount.textContent=espConut
 qantiteTotal.textContent= QteTotal
 piceTotal.textContent = ValStock
}