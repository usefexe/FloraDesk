export function valideName(name){
return /^[\p{L}][\p{L} '-]{3,59}$/u.test(name.trim());
}

export function valideSelect(category){
    return category!==''
}

export function ValideNumber(number){
 return   /^[\p{L} '-]{3,}$/u.test(number)
} 